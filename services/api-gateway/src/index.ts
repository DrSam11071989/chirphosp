/**
 * API Gateway - Club & Hospitality Intelligence Platform
 * Enterprise-grade API Gateway with advanced routing, security, and monitoring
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
import { createProxyMiddleware, Options } from 'http-proxy-middleware';
import Redis from 'ioredis';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import pinoHttp from 'pino-http';
import pino from 'pino';
import promClient from 'prom-client';

// Import configurations and middleware
import { config } from './config';
import { rateLimitStore } from './middleware/rateLimitStore';
import { authMiddleware } from './middleware/auth';
import { circuitBreaker } from './middleware/circuitBreaker';
import { requestTracing } from './middleware/tracing';
import { healthCheck } from './routes/health';
import { metricsRoute } from './routes/metrics';
import { docsRoute } from './routes/docs';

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

// Initialize Redis for caching and session storage
const redis = new Redis(config.REDIS_URL, {
  retryDelayOnFailover: 100,
  enableReadyCheck: true,
  maxRetriesPerRequest: 3,
  lazyConnect: true,
  connectTimeout: 10000,
  commandTimeout: 5000
});

// Initialize Prometheus metrics
const httpRequestDuration = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code', 'service'],
  buckets: [0.1, 0.5, 1, 2, 5, 10]
});

const httpRequestTotal = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code', 'service']
});

const activeConnections = new promClient.Gauge({
  name: 'active_connections',
  help: 'Number of active connections'
});

// Register default metrics
promClient.register.registerMetric(httpRequestDuration);
promClient.register.registerMetric(httpRequestTotal);
promClient.register.registerMetric(activeConnections);
promClient.collectDefaultMetrics({ register: promClient.register });

class APIGateway {
  private app: Express;
  private server: any;

  constructor() {
    this.app = express();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupProxies();
    this.setupErrorHandling();
  }

  private setupMiddleware(): void {
    // Security middleware
    this.app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https:"],
          scriptSrc: ["'self'"],
          connectSrc: ["'self'", "wss:", "ws:"]
        }
      },
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
      }
    }));

    // CORS configuration
    this.app.use(cors({
      origin: config.CORS_ORIGINS,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-API-Key',
        'X-Request-ID',
        'X-Forwarded-For',
        'X-Real-IP'
      ],
      exposedHeaders: ['X-Request-ID', 'X-Rate-Limit-Remaining']
    }));

    // Compression middleware
    this.app.use(compression({
      filter: (req, res) => {
        if (req.headers['x-no-compression']) {
          return false;
        }
        return compression.filter(req, res);
      },
      threshold: 1024
    }));

    // Request parsing
    this.app.use(express.json({ 
      limit: '10mb',
      verify: (req, res, buf) => {
        if (buf && buf.length) {
          (req as any).rawBody = buf;
        }
      }
    }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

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
      },
      customSuccessMessage: (req, res) => {
        return `${req.method} ${req.url} ${res.statusCode}`;
      },
      customErrorMessage: (req, res, error) => {
        return `${req.method} ${req.url} ${res.statusCode} - ${error.message}`;
      }
    }));

    // Metrics middleware
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      const start = Date.now();
      activeConnections.inc();

      res.on('finish', () => {
        const duration = (Date.now() - start) / 1000;
        const route = req.route?.path || req.path;
        const service = this.getServiceNameFromPath(req.path);

        httpRequestDuration
          .labels(req.method, route, res.statusCode.toString(), service)
          .observe(duration);

        httpRequestTotal
          .labels(req.method, route, res.statusCode.toString(), service)
          .inc();

        activeConnections.dec();
      });

      next();
    });

    // Rate limiting
    this.app.use('/api', rateLimit({
      store: rateLimitStore,
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: config.API_RATE_LIMIT,
      message: {
        error: 'Too many requests',
        code: 'RATE_LIMIT_EXCEEDED',
        retryAfter: '15 minutes'
      },
      standardHeaders: true,
      legacyHeaders: false,
      keyGenerator: (req: Request) => {
        return req.ip + ':' + (req.headers['x-api-key'] || 'anonymous');
      }
    }));

    // Request tracing
    this.app.use(requestTracing);

    // Circuit breaker for downstream services
    this.app.use(circuitBreaker);
  }

  private setupRoutes(): void {
    // Health check endpoints
    this.app.use('/health', healthCheck);
    this.app.use('/metrics', metricsRoute);
    this.app.use('/docs', docsRoute);

    // API info endpoint
    this.app.get('/api', (req: Request, res: Response) => {
      res.json({
        name: 'Club & Hospitality Intelligence Platform API Gateway',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        services: {
          auth: `${config.AUTH_SERVICE_URL}/health`,
          users: `${config.USER_SERVICE_URL}/health`,
          clubs: `${config.CLUB_SERVICE_URL}/health`,
          analytics: `${config.ANALYTICS_SERVICE_URL}/health`,
          events: `${config.EVENT_SERVICE_URL}/health`,
          feedback: `${config.FEEDBACK_SERVICE_URL}/health`,
          notifications: `${config.NOTIFICATION_SERVICE_URL}/health`
        },
        documentation: '/docs',
        metrics: '/metrics'
      });
    });

    // CORS preflight
    this.app.options('*', cors());
  }

  private setupProxies(): void {
    // Service proxy configurations
    const proxyConfigs = [
      {
        path: '/api/auth',
        target: config.AUTH_SERVICE_URL,
        serviceName: 'auth-service'
      },
      {
        path: '/api/users',
        target: config.USER_SERVICE_URL,
        serviceName: 'user-service'
      },
      {
        path: '/api/clubs',
        target: config.CLUB_SERVICE_URL,
        serviceName: 'club-service'
      },
      {
        path: '/api/analytics',
        target: config.ANALYTICS_SERVICE_URL,
        serviceName: 'analytics-service'
      },
      {
        path: '/api/events',
        target: config.EVENT_SERVICE_URL,
        serviceName: 'event-service'
      },
      {
        path: '/api/feedback',
        target: config.FEEDBACK_SERVICE_URL,
        serviceName: 'feedback-service'
      },
      {
        path: '/api/notifications',
        target: config.NOTIFICATION_SERVICE_URL,
        serviceName: 'notification-service'
      }
    ];

    proxyConfigs.forEach(({ path, target, serviceName }) => {
      const proxyOptions: Options = {
        target,
        changeOrigin: true,
        pathRewrite: {
          [`^${path}`]: ''
        },
        timeout: 30000,
        proxyTimeout: 30000,
        onError: (err, req, res) => {
          logger.error({ err, path, target }, 'Proxy error');
          if (!res.headersSent) {
            (res as Response).status(502).json({
              error: 'Service temporarily unavailable',
              code: 'SERVICE_UNAVAILABLE',
              service: serviceName,
              timestamp: new Date().toISOString()
            });
          }
        },
        onProxyReq: (proxyReq, req, res) => {
          // Add service name header
          proxyReq.setHeader('X-Service-Name', serviceName);
          proxyReq.setHeader('X-Request-ID', req.id);
          proxyReq.setHeader('X-Gateway-Timestamp', new Date().toISOString());

          // Forward authentication headers
          if (req.headers.authorization) {
            proxyReq.setHeader('Authorization', req.headers.authorization);
          }
          if (req.headers['x-api-key']) {
            proxyReq.setHeader('X-API-Key', req.headers['x-api-key']);
          }

          logger.debug({ path, target, method: req.method }, 'Proxying request');
        },
        onProxyRes: (proxyRes, req, res) => {
          // Add CORS headers
          proxyRes.headers['Access-Control-Allow-Origin'] = config.CORS_ORIGINS.join(',');
          proxyRes.headers['Access-Control-Allow-Credentials'] = 'true';
          
          logger.debug({ 
            path, 
            target, 
            statusCode: proxyRes.statusCode 
          }, 'Proxy response received');
        }
      };

      // Apply authentication middleware to protected routes
      if (!path.includes('/auth/login') && !path.includes('/health')) {
        this.app.use(path, authMiddleware);
      }

      this.app.use(path, createProxyMiddleware(proxyOptions));
    });
  }

  private setupErrorHandling(): void {
    // 404 handler
    this.app.use('*', (req: Request, res: Response) => {
      res.status(404).json({
        error: 'Endpoint not found',
        code: 'NOT_FOUND',
        path: req.originalUrl,
        timestamp: new Date().toISOString()
      });
    });

    // Global error handler
    this.app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      logger.error({ err, req: req.id }, 'Unhandled error');

      if (res.headersSent) {
        return next(err);
      }

      res.status(500).json({
        error: 'Internal server error',
        code: 'INTERNAL_ERROR',
        requestId: req.id,
        timestamp: new Date().toISOString(),
        ...(config.NODE_ENV === 'development' && { stack: err.stack })
      });
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (reason, promise) => {
      logger.error({ reason, promise }, 'Unhandled promise rejection');
    });

    // Handle uncaught exceptions
    process.on('uncaughtException', (error) => {
      logger.fatal({ error }, 'Uncaught exception');
      process.exit(1);
    });
  }

  private getServiceNameFromPath(path: string): string {
    if (path.startsWith('/api/auth')) return 'auth-service';
    if (path.startsWith('/api/users')) return 'user-service';
    if (path.startsWith('/api/clubs')) return 'club-service';
    if (path.startsWith('/api/analytics')) return 'analytics-service';
    if (path.startsWith('/api/events')) return 'event-service';
    if (path.startsWith('/api/feedback')) return 'feedback-service';
    if (path.startsWith('/api/notifications')) return 'notification-service';
    return 'gateway';
  }

  public async start(): Promise<void> {
    try {
      // Test Redis connection
      await redis.ping();
      logger.info('Redis connection established');

      // Start HTTP server
      this.server = this.app.listen(config.PORT, () => {
        logger.info({
          port: config.PORT,
          env: config.NODE_ENV,
          services: {
            auth: config.AUTH_SERVICE_URL,
            users: config.USER_SERVICE_URL,
            clubs: config.CLUB_SERVICE_URL,
            analytics: config.ANALYTICS_SERVICE_URL,
            events: config.EVENT_SERVICE_URL,
            feedback: config.FEEDBACK_SERVICE_URL,
            notifications: config.NOTIFICATION_SERVICE_URL
          }
        }, '🚀 API Gateway started successfully');
      });

      // Graceful shutdown
      process.on('SIGTERM', () => this.shutdown('SIGTERM'));
      process.on('SIGINT', () => this.shutdown('SIGINT'));

    } catch (error) {
      logger.error({ error }, 'Failed to start API Gateway');
      process.exit(1);
    }
  }

  private async shutdown(signal: string): Promise<void> {
    logger.info({ signal }, 'Received shutdown signal');

    if (this.server) {
      this.server.close(() => {
        logger.info('HTTP server closed');
      });
    }

    try {
      await redis.quit();
      logger.info('Redis connection closed');
    } catch (error) {
      logger.error({ error }, 'Error closing Redis connection');
    }

    process.exit(0);
  }
}

// Start the API Gateway
if (require.main === module) {
  const gateway = new APIGateway();
  gateway.start().catch((error) => {
    console.error('Failed to start API Gateway:', error);
    process.exit(1);
  });
}

export { APIGateway };
