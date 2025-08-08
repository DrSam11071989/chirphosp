/**
 * API Gateway Configuration
 * Environment-based configuration with validation and defaults
 */

import { z } from 'zod';

const configSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  PORT: z.coerce.number().min(1).max(65535).default(3000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  
  // Redis Configuration
  REDIS_URL: z.string().url().default('redis://localhost:6379'),
  
  // CORS Configuration
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  
  // Rate Limiting
  API_RATE_LIMIT: z.coerce.number().min(1).default(1000),
  
  // JWT Configuration
  JWT_SECRET: z.string().min(32).default('ChirpJWTSecret2024VerySecureKey'),
  JWT_EXPIRES_IN: z.string().default('24h'),
  
  // Service URLs
  AUTH_SERVICE_URL: z.string().url().default('http://auth-service:3001'),
  USER_SERVICE_URL: z.string().url().default('http://user-service:3002'),
  CLUB_SERVICE_URL: z.string().url().default('http://club-service:3003'),
  ANALYTICS_SERVICE_URL: z.string().url().default('http://analytics-service:3004'),
  EVENT_SERVICE_URL: z.string().url().default('http://event-service:3005'),
  FEEDBACK_SERVICE_URL: z.string().url().default('http://feedback-service:3006'),
  NOTIFICATION_SERVICE_URL: z.string().url().default('http://notification-service:3007'),
  
  // Security
  API_KEY_HEADER: z.string().default('X-API-Key'),
  ENCRYPTION_KEY: z.string().min(32).default('ChirpEncryptionKey2024VerySecure'),
  
  // Monitoring
  ENABLE_METRICS: z.coerce.boolean().default(true),
  ENABLE_TRACING: z.coerce.boolean().default(true),
  METRICS_PATH: z.string().default('/metrics'),
  
  // Circuit Breaker
  CIRCUIT_BREAKER_FAILURE_THRESHOLD: z.coerce.number().min(1).default(5),
  CIRCUIT_BREAKER_TIMEOUT: z.coerce.number().min(1000).default(60000),
  CIRCUIT_BREAKER_RESET_TIMEOUT: z.coerce.number().min(1000).default(30000)
});

// Parse and validate environment variables
const parseConfig = () => {
  try {
    const env = {
      ...process.env,
      CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173'
    };
    
    const parsed = configSchema.parse(env);
    
    // Parse CORS origins
    const corsOrigins = parsed.CORS_ORIGIN.split(',').map(origin => origin.trim());
    
    return {
      ...parsed,
      CORS_ORIGINS: corsOrigins
    };
  } catch (error) {
    console.error('Configuration validation failed:', error);
    process.exit(1);
  }
};

export const config = parseConfig();

// Export types
export type Config = typeof config;

// Configuration validation report
export const getConfigReport = () => ({
  environment: config.NODE_ENV,
  port: config.PORT,
  logLevel: config.LOG_LEVEL,
  redisConnected: !!config.REDIS_URL,
  corsOrigins: config.CORS_ORIGINS,
  rateLimit: config.API_RATE_LIMIT,
  services: {
    auth: config.AUTH_SERVICE_URL,
    users: config.USER_SERVICE_URL,
    clubs: config.CLUB_SERVICE_URL,
    analytics: config.ANALYTICS_SERVICE_URL,
    events: config.EVENT_SERVICE_URL,
    feedback: config.FEEDBACK_SERVICE_URL,
    notifications: config.NOTIFICATION_SERVICE_URL
  },
  security: {
    jwtConfigured: !!config.JWT_SECRET,
    encryptionConfigured: !!config.ENCRYPTION_KEY,
    apiKeyHeader: config.API_KEY_HEADER
  },
  monitoring: {
    metricsEnabled: config.ENABLE_METRICS,
    tracingEnabled: config.ENABLE_TRACING,
    metricsPath: config.METRICS_PATH
  },
  circuitBreaker: {
    failureThreshold: config.CIRCUIT_BREAKER_FAILURE_THRESHOLD,
    timeout: config.CIRCUIT_BREAKER_TIMEOUT,
    resetTimeout: config.CIRCUIT_BREAKER_RESET_TIMEOUT
  }
});
