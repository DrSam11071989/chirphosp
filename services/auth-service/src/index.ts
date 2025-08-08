/**
 * Authentication Service - Club & Hospitality Intelligence Platform
 * Enterprise-grade authentication with JWT, MFA, session management, and security features
 * 
 * @author Chirp Platform Team
 * @version 1.0.0
 * @since 2024-01-01
 */

import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import speakeasy from 'speakeasy';
import qrcode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';
import pino from 'pino';
import pinoHttp from 'pino-http';
import promClient from 'prom-client';
import Redis from 'ioredis';
import { Pool } from 'pg';
import crypto from 'crypto';

// Import configurations and utilities
import { config } from './config';
import { DatabaseService } from './services/database';
import { CacheService } from './services/cache';
import { SecurityService } from './services/security';
import { ValidationService } from './services/validation';
import { AuditService } from './services/audit';
import { healthRoutes } from './routes/health';
import { authRoutes } from './routes/auth';
import { userRoutes } from './routes/users';
import { sessionRoutes } from './routes/sessions';
import { securityRoutes } from './routes/security';

// Initialize logger
const logger = pino({
  level: config.LOG_LEVEL,
  transport: config.NODE_ENV === 'development' ? {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname'
    }
  } : undefined
});

// Initialize metrics
const authAttempts = new promClient.Counter({
  name: 'auth_attempts_total',
  help: 'Total authentication attempts',
  labelNames: ['type', 'status', 'ip']
});

const activeTokens = new promClient.Gauge({
  name: 'active_tokens_total',
  help: 'Number of active JWT tokens'
});

const mfaOperations = new promClient.Counter({
  name: 'mfa_operations_total',
  help: 'Total MFA operations',
  labelNames: ['operation', 'status']
});

promClient.register.registerMetric(authAttempts);
promClient.register.registerMetric(activeTokens);
promClient.register.registerMetric(mfaOperations);

class AuthenticationService {
  private app: Express;
  private server: any;
  private db: DatabaseService;
  private cache: CacheService;
  private security: SecurityService;
  private validation: ValidationService;
  private audit: AuditService;

  constructor() {
    this.app = express();
    this.initializeServices();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  private async initializeServices(): Promise<void> {
    try {
      // Initialize database connection
      this.db = new DatabaseService(config.DATABASE_URL);
      await this.db.connect();

      // Initialize cache service
      this.cache = new CacheService(config.REDIS_URL);
      await this.cache.connect();

      // Initialize security service
      this.security = new SecurityService();

      // Initialize validation service
      this.validation = new ValidationService();

      // Initialize audit service
      this.audit = new AuditService(this.db, this.cache);

      logger.info('All services initialized successfully');
    } catch (error) {
      logger.error({ error }, 'Failed to initialize services');
      throw error;
    }
  }

  private setupMiddleware(): void {
    // Security headers
    this.app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", "data:", "https:"],
          connectSrc: ["'self'"]
        }
      },
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
      }
    }));

    // CORS
    this.app.use(cors({
      origin: config.CORS_ORIGINS,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-API-Key', 'X-Request-ID']
    }));

    // Compression
    this.app.use(compression());

    // Body parsing
    this.app.use(express.json({ limit: '1mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '1mb' }));

    // Request ID and logging
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      req.id = req.headers['x-request-id'] as string || uuidv4();
      res.setHeader('X-Request-ID', req.id);
      next();
    });

    this.app.use(pinoHttp({
      logger,
      customLogLevel: (req, res, error) => {
        if (res.statusCode >= 400 && res.statusCode < 500) return 'warn';
        if (res.statusCode >= 500 || error) return 'error';
        if (req.url?.includes('/health')) return 'silent';
        return 'info';
      }
    }));

    // Rate limiting for authentication endpoints
    this.app.use('/auth/login', rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 5, // 5 attempts per window
      message: {
        error: 'Too many login attempts',
        code: 'LOGIN_RATE_LIMITED',
        retryAfter: '15 minutes'
      },
      standardHeaders: true,
      legacyHeaders: false,
      keyGenerator: (req) => `login:${req.ip}:${req.body?.email || 'unknown'}`
    }));

    this.app.use('/auth/register', rateLimit({
      windowMs: 60 * 60 * 1000, // 1 hour
      max: 3, // 3 registrations per hour
      message: {
        error: 'Too many registration attempts',
        code: 'REGISTRATION_RATE_LIMITED'
      }
    }));

    // Security middleware for sensitive operations
    this.app.use('/auth/mfa', rateLimit({
      windowMs: 5 * 60 * 1000, // 5 minutes
      max: 10, // 10 MFA attempts per window
      message: {
        error: 'Too many MFA attempts',
        code: 'MFA_RATE_LIMITED'
      }
    }));

    // Metrics collection
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      const start = Date.now();

      res.on('finish', () => {
        const duration = Date.now() - start;
        
        // Track authentication attempts
        if (req.path.includes('/login')) {
          authAttempts.labels(
            'login',
            res.statusCode === 200 ? 'success' : 'failure',
            req.ip
          ).inc();
        }

        // Track MFA operations
        if (req.path.includes('/mfa')) {
          mfaOperations.labels(
            req.method.toLowerCase(),
            res.statusCode < 400 ? 'success' : 'failure'
          ).inc();
        }
      });

      next();
    });
  }

  private setupRoutes(): void {
    // Health check
    this.app.use('/health', healthRoutes);

    // Authentication routes
    this.app.use('/auth', authRoutes(this.db, this.cache, this.security, this.validation, this.audit));

    // User management routes
    this.app.use('/users', userRoutes(this.db, this.cache, this.security, this.validation, this.audit));

    // Session management routes
    this.app.use('/sessions', sessionRoutes(this.db, this.cache, this.security, this.audit));

    // Security operations routes
    this.app.use('/security', securityRoutes(this.db, this.cache, this.security, this.audit));

    // Service info
    this.app.get('/', (req: Request, res: Response) => {
      res.json({
        service: 'Authentication Service',
        version: '1.0.0',
        status: 'healthy',
        features: [
          'JWT Authentication',
          'Multi-Factor Authentication',
          'Session Management',
          'Password Security',
          'Audit Logging',
          'Rate Limiting',
          'Account Lockout Protection'
        ],
        endpoints: {
          login: '/auth/login',
          register: '/auth/register',
          logout: '/auth/logout',
          refresh: '/auth/refresh',
          mfa: '/auth/mfa',
          passwordReset: '/auth/password-reset',
          sessions: '/sessions',
          health: '/health'
        },
        timestamp: new Date().toISOString()
      });
    });
  }

  private setupErrorHandling(): void {
    // 404 handler
    this.app.use('*', (req: Request, res: Response) => {
      logger.warn({ path: req.originalUrl }, 'Endpoint not found');
      
      res.status(404).json({
        error: 'Endpoint not found',
        code: 'NOT_FOUND',
        path: req.originalUrl,
        timestamp: new Date().toISOString()
      });
    });

    // Global error handler
    this.app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      logger.error({ err, requestId: req.id }, 'Unhandled error');

      // Don't expose internal errors in production
      const isDevelopment = config.NODE_ENV === 'development';

      res.status(500).json({
        error: 'Internal server error',
        code: 'INTERNAL_ERROR',
        requestId: req.id,
        timestamp: new Date().toISOString(),
        ...(isDevelopment && { details: err.message, stack: err.stack })
      });
    });

    // Unhandled promise rejection
    process.on('unhandledRejection', (reason, promise) => {
      logger.error({ reason, promise }, 'Unhandled promise rejection');
    });

    // Uncaught exception
    process.on('uncaughtException', (error) => {
      logger.fatal({ error }, 'Uncaught exception');
      process.exit(1);
    });
  }

  public async start(): Promise<void> {
    try {
      // Ensure database connection is ready
      await this.db.healthCheck();
      await this.cache.healthCheck();

      // Start HTTP server
      this.server = this.app.listen(config.PORT, () => {
        logger.info({
          port: config.PORT,
          env: config.NODE_ENV,
          features: {
            mfa: config.MFA_ENABLED,
            passwordComplexity: config.PASSWORD_MIN_LENGTH,
            sessionTimeout: config.SESSION_TIMEOUT,
            maxLoginAttempts: config.MAX_LOGIN_ATTEMPTS
          }
        }, '🔐 Authentication Service started successfully');
      });

      // Graceful shutdown handlers
      process.on('SIGTERM', () => this.shutdown('SIGTERM'));
      process.on('SIGINT', () => this.shutdown('SIGINT'));

    } catch (error) {
      logger.error({ error }, 'Failed to start Authentication Service');
      process.exit(1);
    }
  }

  private async shutdown(signal: string): Promise<void> {
    logger.info({ signal }, 'Received shutdown signal');

    // Close HTTP server
    if (this.server) {
      this.server.close(() => {
        logger.info('HTTP server closed');
      });
    }

    try {
      // Close database connection
      if (this.db) {
        await this.db.disconnect();
        logger.info('Database connection closed');
      }

      // Close cache connection
      if (this.cache) {
        await this.cache.disconnect();
        logger.info('Cache connection closed');
      }
    } catch (error) {
      logger.error({ error }, 'Error during shutdown');
    }

    process.exit(0);
  }
}

// Start the service
if (require.main === module) {
  const authService = new AuthenticationService();
  authService.start().catch((error) => {
    console.error('Failed to start Authentication Service:', error);
    process.exit(1);
  });
}

export { AuthenticationService };
