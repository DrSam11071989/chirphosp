/**
 * API Gateway Authentication Middleware Tests
 * Comprehensive test suite with Jest and Supertest
 */

import request from 'supertest';
import jwt from 'jsonwebtoken';
import { Express } from 'express';
import { APIGateway } from '../src/index';
import { config } from '../src/config';
import Redis from 'ioredis';

// Mock Redis
jest.mock('ioredis');
const mockRedis = {
  get: jest.fn(),
  set: jest.fn(),
  setex: jest.fn(),
  incr: jest.fn(),
  expire: jest.fn(),
  ping: jest.fn().mockResolvedValue('PONG'),
  quit: jest.fn()
};
(Redis as any).mockImplementation(() => mockRedis);

describe('API Gateway Authentication', () => {
  let app: Express;
  let gateway: APIGateway;

  beforeAll(async () => {
    // Set test environment
    process.env.NODE_ENV = 'test';
    process.env.JWT_SECRET = 'test-jwt-secret-very-secure-key';
    process.env.REDIS_URL = 'redis://localhost:6379';
    
    gateway = new APIGateway();
    app = (gateway as any).app;
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('JWT Authentication', () => {
    const validUser = {
      userId: 'user-123',
      email: 'test@example.com',
      role: 'club_admin',
      clubId: 'club-123',
      permissions: ['clubs:read', 'clubs:write']
    };

    const createValidToken = (payload = validUser) => {
      return jwt.sign(payload, config.JWT_SECRET, { expiresIn: '1h' });
    };

    test('should allow access with valid JWT token', async () => {
      const token = createValidToken();
      
      // Mock Redis responses
      mockRedis.get.mockResolvedValueOnce(null); // blacklist check
      mockRedis.get.mockResolvedValueOnce('{"active": true}'); // session check
      mockRedis.setex.mockResolvedValueOnce('OK'); // update activity

      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', `Bearer ${token}`)
        .expect(404); // 404 because we're testing auth, not the actual endpoint

      expect(response.status).not.toBe(401);
    });

    test('should reject expired JWT token', async () => {
      const expiredToken = jwt.sign(validUser, config.JWT_SECRET, { expiresIn: '-1h' });

      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', `Bearer ${expiredToken}`)
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });

    test('should reject blacklisted token', async () => {
      const token = createValidToken();
      mockRedis.get.mockResolvedValueOnce('blacklisted'); // blacklist check

      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', `Bearer ${token}`)
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });

    test('should reject invalid token format', async () => {
      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });

    test('should reject missing authorization header', async () => {
      const response = await request(app)
        .get('/api/users/profile')
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });

    test('should reject token with invalid session', async () => {
      const token = createValidToken();
      
      mockRedis.get.mockResolvedValueOnce(null); // blacklist check
      mockRedis.get.mockResolvedValueOnce(null); // session check (no session)

      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', `Bearer ${token}`)
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });
  });

  describe('API Key Authentication', () => {
    test('should allow access with valid API key', async () => {
      // Mock API key validation
      mockRedis.get.mockResolvedValueOnce(JSON.stringify({
        id: 'api-key-123',
        name: 'Test API Key',
        permissions: ['*'],
        rateLimit: 1000,
        isActive: true
      }));
      mockRedis.incr.mockResolvedValueOnce(1);
      mockRedis.expire.mockResolvedValueOnce(1);
      mockRedis.setex.mockResolvedValueOnce('OK');

      const response = await request(app)
        .get('/api/users/profile')
        .set('X-API-Key', 'chirp-demo-key-2024')
        .expect(404); // 404 because we're testing auth, not the actual endpoint

      expect(response.status).not.toBe(401);
    });

    test('should reject invalid API key', async () => {
      mockRedis.get.mockResolvedValueOnce(null); // no cached key

      const response = await request(app)
        .get('/api/users/profile')
        .set('X-API-Key', 'invalid-key')
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });

    test('should reject inactive API key', async () => {
      mockRedis.get.mockResolvedValueOnce(JSON.stringify({
        id: 'api-key-123',
        name: 'Test API Key',
        permissions: ['*'],
        rateLimit: 1000,
        isActive: false // inactive
      }));

      const response = await request(app)
        .get('/api/users/profile')
        .set('X-API-Key', 'test-key')
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });

    test('should reject API key that exceeds rate limit', async () => {
      mockRedis.get.mockResolvedValueOnce(JSON.stringify({
        id: 'api-key-123',
        name: 'Test API Key',
        permissions: ['*'],
        rateLimit: 100,
        isActive: true
      }));
      mockRedis.incr.mockResolvedValueOnce(101); // exceeds limit

      const response = await request(app)
        .get('/api/users/profile')
        .set('X-API-Key', 'test-key')
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });
  });

  describe('Public Endpoints', () => {
    test('should allow access to health endpoint without authentication', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status');
    });

    test('should allow access to login endpoint without authentication', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password' })
        .expect(502); // 502 because auth service is not running in test

      // Should not be 401 (unauthorized)
      expect(response.status).not.toBe(401);
    });

    test('should allow access to metrics endpoint without authentication', async () => {
      const response = await request(app)
        .get('/metrics')
        .expect(200);

      expect(response.text).toContain('# HELP');
    });
  });

  describe('Permission-based Access Control', () => {
    test('should enforce permission requirements', async () => {
      const token = jwt.sign({
        userId: 'user-123',
        email: 'test@example.com',
        role: 'club_member',
        permissions: ['events:read'] // limited permissions
      }, config.JWT_SECRET, { expiresIn: '1h' });

      mockRedis.get.mockResolvedValueOnce(null); // blacklist check
      mockRedis.get.mockResolvedValueOnce('{"active": true}'); // session check
      mockRedis.setex.mockResolvedValueOnce('OK'); // update activity

      // This would require clubs:read permission
      const response = await request(app)
        .get('/api/clubs/123')
        .set('Authorization', `Bearer ${token}`)
        .expect(403);

      expect(response.body).toMatchObject({
        error: 'Insufficient permissions',
        code: 'FORBIDDEN'
      });
    });

    test('should allow wildcard permissions', async () => {
      const token = jwt.sign({
        userId: 'user-123',
        email: 'test@example.com',
        role: 'platform_admin',
        permissions: ['*'] // wildcard permission
      }, config.JWT_SECRET, { expiresIn: '1h' });

      mockRedis.get.mockResolvedValueOnce(null); // blacklist check
      mockRedis.get.mockResolvedValueOnce('{"active": true}'); // session check
      mockRedis.setex.mockResolvedValueOnce('OK'); // update activity

      const response = await request(app)
        .get('/api/clubs/123')
        .set('Authorization', `Bearer ${token}`)
        .expect(404); // 404 because we're testing auth, not the actual endpoint

      expect(response.status).not.toBe(403);
    });
  });

  describe('Role-based Access Control', () => {
    test('should enforce role requirements', async () => {
      const memberToken = jwt.sign({
        userId: 'user-123',
        email: 'test@example.com',
        role: 'club_member',
        permissions: ['*']
      }, config.JWT_SECRET, { expiresIn: '1h' });

      mockRedis.get.mockResolvedValueOnce(null); // blacklist check
      mockRedis.get.mockResolvedValueOnce('{"active": true}'); // session check
      mockRedis.setex.mockResolvedValueOnce('OK'); // update activity

      // This endpoint requires admin role
      const response = await request(app)
        .get('/api/admin/users')
        .set('Authorization', `Bearer ${memberToken}`)
        .expect(403);

      expect(response.body).toMatchObject({
        error: 'Insufficient role permissions',
        code: 'FORBIDDEN'
      });
    });
  });

  describe('Club Access Control', () => {
    test('should enforce club-specific access', async () => {
      const token = jwt.sign({
        userId: 'user-123',
        email: 'test@example.com',
        role: 'club_admin',
        clubId: 'club-123', // different club
        permissions: ['*']
      }, config.JWT_SECRET, { expiresIn: '1h' });

      mockRedis.get.mockResolvedValueOnce(null); // blacklist check
      mockRedis.get.mockResolvedValueOnce('{"active": true}'); // session check
      mockRedis.setex.mockResolvedValueOnce('OK'); // update activity

      // Trying to access different club
      const response = await request(app)
        .get('/api/clubs/club-456/members')
        .set('Authorization', `Bearer ${token}`)
        .expect(403);

      expect(response.body).toMatchObject({
        error: 'Club access denied',
        code: 'CLUB_ACCESS_FORBIDDEN'
      });
    });

    test('should allow platform admin access to any club', async () => {
      const token = jwt.sign({
        userId: 'user-123',
        email: 'admin@example.com',
        role: 'platform_admin',
        permissions: ['*']
      }, config.JWT_SECRET, { expiresIn: '1h' });

      mockRedis.get.mockResolvedValueOnce(null); // blacklist check
      mockRedis.get.mockResolvedValueOnce('{"active": true}'); // session check
      mockRedis.setex.mockResolvedValueOnce('OK'); // update activity

      const response = await request(app)
        .get('/api/clubs/any-club-id/members')
        .set('Authorization', `Bearer ${token}`)
        .expect(404); // 404 because we're testing auth, not the actual endpoint

      expect(response.status).not.toBe(403);
    });
  });

  describe('Error Handling', () => {
    test('should handle Redis connection errors gracefully', async () => {
      const token = jwt.sign({
        userId: 'user-123',
        email: 'test@example.com',
        role: 'club_admin',
        permissions: ['*']
      }, config.JWT_SECRET, { expiresIn: '1h' });

      // Mock Redis error
      mockRedis.get.mockRejectedValueOnce(new Error('Redis connection error'));

      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', `Bearer ${token}`)
        .expect(500);

      expect(response.body).toMatchObject({
        error: 'Authentication service error',
        code: 'AUTH_SERVICE_ERROR'
      });
    });

    test('should handle malformed JWT gracefully', async () => {
      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', 'Bearer not.a.jwt')
        .expect(401);

      expect(response.body).toMatchObject({
        error: 'Authentication required',
        code: 'UNAUTHORIZED'
      });
    });
  });

  describe('Security Headers', () => {
    test('should set security headers', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.headers).toHaveProperty('x-content-type-options', 'nosniff');
      expect(response.headers).toHaveProperty('x-frame-options', 'DENY');
      expect(response.headers).toHaveProperty('x-xss-protection', '0');
    });

    test('should set CORS headers', async () => {
      const response = await request(app)
        .options('/api/users')
        .set('Origin', 'http://localhost:5173')
        .expect(204);

      expect(response.headers).toHaveProperty('access-control-allow-origin');
      expect(response.headers).toHaveProperty('access-control-allow-methods');
    });
  });

  describe('Rate Limiting', () => {
    test('should track API usage', async () => {
      const apiKey = 'chirp-demo-key-2024';
      
      mockRedis.get.mockResolvedValueOnce(JSON.stringify({
        id: 'api-key-123',
        name: 'Test API Key',
        permissions: ['*'],
        rateLimit: 1000,
        isActive: true
      }));
      mockRedis.incr.mockResolvedValueOnce(1);
      mockRedis.expire.mockResolvedValueOnce(1);
      mockRedis.setex.mockResolvedValueOnce('OK');

      await request(app)
        .get('/api/users/profile')
        .set('X-API-Key', apiKey);

      expect(mockRedis.incr).toHaveBeenCalledWith(expect.stringContaining('ratelimit:apikey:'));
    });
  });

  afterAll(async () => {
    // Cleanup
    if (gateway) {
      await (gateway as any).shutdown('TEST');
    }
  });
});

describe('API Gateway Integration', () => {
  let app: Express;
  let gateway: APIGateway;

  beforeAll(async () => {
    gateway = new APIGateway();
    app = (gateway as any).app;
  });

  test('should return API information', async () => {
    const response = await request(app)
      .get('/api')
      .expect(200);

    expect(response.body).toMatchObject({
      name: 'Club & Hospitality Intelligence Platform API Gateway',
      version: '1.0.0',
      services: expect.any(Object),
      documentation: '/docs',
      metrics: '/metrics'
    });
  });

  test('should return 404 for non-existent endpoints', async () => {
    const response = await request(app)
      .get('/non-existent-endpoint')
      .expect(404);

    expect(response.body).toMatchObject({
      error: 'Endpoint not found',
      code: 'NOT_FOUND'
    });
  });

  test('should handle CORS preflight requests', async () => {
    const response = await request(app)
      .options('/api/users')
      .set('Origin', 'http://localhost:5173')
      .set('Access-Control-Request-Method', 'GET')
      .set('Access-Control-Request-Headers', 'Authorization')
      .expect(204);

    expect(response.headers).toHaveProperty('access-control-allow-origin');
  });

  afterAll(async () => {
    if (gateway) {
      await (gateway as any).shutdown('TEST');
    }
  });
});
