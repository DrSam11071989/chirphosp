/**
 * Authentication Middleware for API Gateway
 * Handles JWT validation, API key verification, and user context
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Redis from 'ioredis';
import { config } from '../config';
import pino from 'pino';

const logger = pino().child({ module: 'auth-middleware' });
const redis = new Redis(config.REDIS_URL);

// Extend Request interface to include user context
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: string;
        clubId?: string;
        permissions: string[];
      };
      apiKey?: {
        id: string;
        name: string;
        permissions: string[];
        rateLimit: number;
      };
      isAuthenticated: boolean;
    }
  }
}

interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  clubId?: string;
  permissions: string[];
  iat: number;
  exp: number;
}

interface APIKeyData {
  id: string;
  name: string;
  clubId?: string;
  permissions: string[];
  rateLimit: number;
  isActive: boolean;
}

/**
 * Main authentication middleware
 */
export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    req.isAuthenticated = false;

    // Skip authentication for health checks and public endpoints
    if (isPublicEndpoint(req.path)) {
      return next();
    }

    // Try JWT authentication first
    const jwtResult = await authenticateJWT(req);
    if (jwtResult.success) {
      req.user = jwtResult.user;
      req.isAuthenticated = true;
      logger.debug({ userId: req.user?.id }, 'JWT authentication successful');
      return next();
    }

    // Try API key authentication
    const apiKeyResult = await authenticateAPIKey(req);
    if (apiKeyResult.success) {
      req.apiKey = apiKeyResult.apiKey;
      req.isAuthenticated = true;
      logger.debug({ apiKeyId: req.apiKey?.id }, 'API key authentication successful');
      return next();
    }

    // No valid authentication found
    logger.warn({ 
      path: req.path, 
      ip: req.ip,
      userAgent: req.get('User-Agent')
    }, 'Authentication failed');

    res.status(401).json({
      error: 'Authentication required',
      code: 'UNAUTHORIZED',
      message: 'Valid JWT token or API key required',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    logger.error({ error, path: req.path }, 'Authentication middleware error');
    
    res.status(500).json({
      error: 'Authentication service error',
      code: 'AUTH_SERVICE_ERROR',
      timestamp: new Date().toISOString()
    });
  }
};

/**
 * JWT Authentication
 */
async function authenticateJWT(req: Request): Promise<{
  success: boolean;
  user?: JWTPayload;
  error?: string;
}> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return { success: false, error: 'No Bearer token provided' };
    }

    const token = authHeader.substring(7);
    if (!token) {
      return { success: false, error: 'Empty token' };
    }

    // Check if token is blacklisted
    const blacklisted = await redis.get(`blacklist:${token}`);
    if (blacklisted) {
      return { success: false, error: 'Token blacklisted' };
    }

    // Verify JWT token
    const decoded = jwt.verify(token, config.JWT_SECRET) as JWTPayload;
    
    // Validate token structure
    if (!decoded.userId || !decoded.email || !decoded.role) {
      return { success: false, error: 'Invalid token payload' };
    }

    // Check if user session is still active
    const sessionKey = `session:${decoded.userId}:${token}`;
    const sessionData = await redis.get(sessionKey);
    
    if (!sessionData) {
      return { success: false, error: 'Session expired or invalid' };
    }

    // Update last activity
    await redis.setex(sessionKey, 86400, JSON.stringify({
      lastActivity: new Date().toISOString(),
      ip: req.ip,
      userAgent: req.get('User-Agent')
    }));

    return {
      success: true,
      user: decoded
    };

  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return { success: false, error: 'Token expired' };
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return { success: false, error: 'Invalid token' };
    }
    
    logger.error({ error }, 'JWT authentication error');
    return { success: false, error: 'Token verification failed' };
  }
}

/**
 * API Key Authentication
 */
async function authenticateAPIKey(req: Request): Promise<{
  success: boolean;
  apiKey?: APIKeyData;
  error?: string;
}> {
  try {
    const apiKey = req.headers[config.API_KEY_HEADER.toLowerCase()] as string ||
                   req.headers['x-api-key'] as string ||
                   req.query.api_key as string;

    if (!apiKey) {
      return { success: false, error: 'No API key provided' };
    }

    // Get API key data from cache
    const cacheKey = `apikey:${apiKey}`;
    let apiKeyData = await redis.get(cacheKey);
    
    if (!apiKeyData) {
      // Validate with auth service (fallback)
      const validationResult = await validateAPIKeyWithService(apiKey);
      if (!validationResult.success) {
        return { success: false, error: validationResult.error };
      }
      
      apiKeyData = JSON.stringify(validationResult.data);
      // Cache for 5 minutes
      await redis.setex(cacheKey, 300, apiKeyData);
    }

    const parsedData: APIKeyData = JSON.parse(apiKeyData);
    
    if (!parsedData.isActive) {
      return { success: false, error: 'API key inactive' };
    }

    // Rate limiting check for API key
    const rateLimitKey = `ratelimit:apikey:${parsedData.id}`;
    const currentCount = await redis.incr(rateLimitKey);
    
    if (currentCount === 1) {
      await redis.expire(rateLimitKey, 3600); // 1 hour window
    }
    
    if (currentCount > parsedData.rateLimit) {
      return { success: false, error: 'API key rate limit exceeded' };
    }

    // Update last used timestamp
    await redis.setex(`apikey:lastused:${parsedData.id}`, 86400, JSON.stringify({
      timestamp: new Date().toISOString(),
      ip: req.ip,
      endpoint: req.path
    }));

    return {
      success: true,
      apiKey: parsedData
    };

  } catch (error) {
    logger.error({ error }, 'API key authentication error');
    return { success: false, error: 'API key validation failed' };
  }
}

/**
 * Validate API key with auth service
 */
async function validateAPIKeyWithService(apiKey: string): Promise<{
  success: boolean;
  data?: APIKeyData;
  error?: string;
}> {
  try {
    // In production, this would make an HTTP request to the auth service
    // For demo purposes, we'll use hardcoded valid keys
    const validKeys: Record<string, APIKeyData> = {
      'chirp-demo-key-2024': {
        id: 'demo-key-1',
        name: 'Demo API Key',
        permissions: ['*'],
        rateLimit: 10000,
        isActive: true
      },
      'chirp-platform-admin-2024': {
        id: 'platform-admin-key',
        name: 'Platform Admin Key',
        permissions: ['*'],
        rateLimit: 50000,
        isActive: true
      }
    };

    const keyData = validKeys[apiKey];
    if (!keyData) {
      return { success: false, error: 'Invalid API key' };
    }

    return { success: true, data: keyData };

  } catch (error) {
    logger.error({ error }, 'API key service validation error');
    return { success: false, error: 'Service validation failed' };
  }
}

/**
 * Check if endpoint is public (doesn't require authentication)
 */
function isPublicEndpoint(path: string): boolean {
  const publicPaths = [
    '/health',
    '/metrics',
    '/docs',
    '/api/auth/login',
    '/api/auth/register',
    '/api/auth/forgot-password',
    '/api/auth/reset-password',
    '/api/clubs/public',
    '/api/events/public'
  ];

  return publicPaths.some(publicPath => path.startsWith(publicPath));
}

/**
 * Permission check middleware
 */
export const requirePermission = (permission: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.isAuthenticated) {
      res.status(401).json({
        error: 'Authentication required',
        code: 'UNAUTHORIZED',
        timestamp: new Date().toISOString()
      });
      return;
    }

    const userPermissions = req.user?.permissions || req.apiKey?.permissions || [];
    
    // Check for wildcard permission
    if (userPermissions.includes('*')) {
      return next();
    }

    // Check for specific permission
    if (userPermissions.includes(permission)) {
      return next();
    }

    // Check for permission hierarchy (e.g., 'clubs:read' allows 'clubs:*')
    const [resource, action] = permission.split(':');
    if (userPermissions.includes(`${resource}:*`)) {
      return next();
    }

    logger.warn({
      userId: req.user?.id,
      apiKeyId: req.apiKey?.id,
      requiredPermission: permission,
      userPermissions,
      path: req.path
    }, 'Permission denied');

    res.status(403).json({
      error: 'Insufficient permissions',
      code: 'FORBIDDEN',
      requiredPermission: permission,
      timestamp: new Date().toISOString()
    });
  };
};

/**
 * Role check middleware
 */
export const requireRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.isAuthenticated || !req.user) {
      res.status(401).json({
        error: 'Authentication required',
        code: 'UNAUTHORIZED',
        timestamp: new Date().toISOString()
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      logger.warn({
        userId: req.user.id,
        userRole: req.user.role,
        requiredRoles: roles,
        path: req.path
      }, 'Role access denied');

      res.status(403).json({
        error: 'Insufficient role permissions',
        code: 'FORBIDDEN',
        requiredRoles: roles,
        userRole: req.user.role,
        timestamp: new Date().toISOString()
      });
      return;
    }

    next();
  };
};

/**
 * Club access middleware (ensures user has access to specific club)
 */
export const requireClubAccess = (clubIdParam = 'clubId') => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.isAuthenticated || !req.user) {
      res.status(401).json({
        error: 'Authentication required',
        code: 'UNAUTHORIZED',
        timestamp: new Date().toISOString()
      });
      return;
    }

    const clubId = req.params[clubIdParam] || req.body.clubId;
    
    // Platform admins have access to all clubs
    if (req.user.role === 'platform_admin') {
      return next();
    }

    // Club admins and members must match club
    if (!req.user.clubId || req.user.clubId !== clubId) {
      logger.warn({
        userId: req.user.id,
        userClubId: req.user.clubId,
        requestedClubId: clubId,
        path: req.path
      }, 'Club access denied');

      res.status(403).json({
        error: 'Club access denied',
        code: 'CLUB_ACCESS_FORBIDDEN',
        timestamp: new Date().toISOString()
      });
      return;
    }

    next();
  };
};
