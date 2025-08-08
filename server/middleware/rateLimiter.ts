/**
 * Rate limiting middleware to prevent API abuse
 * Implements sliding window rate limiting with different tiers
 */

import { Request, Response, NextFunction } from "express";

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  message: string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

interface ClientInfo {
  requests: number[];
  blocked: boolean;
  blockedUntil?: number;
}

// In-memory store for demo purposes
// In production, use Redis or similar
const clients = new Map<string, ClientInfo>();

const DEFAULT_CONFIG: RateLimitConfig = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100, // 100 requests per window
  message: "Too many requests, please try again later",
  skipSuccessfulRequests: false,
  skipFailedRequests: false,
};

// Different rate limits for different endpoints
const ENDPOINT_CONFIGS: Record<string, RateLimitConfig> = {
  "/auth/login": {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5, // 5 login attempts per window
    message: "Too many login attempts, please try again later",
  },
  "/auth/register": {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 3, // 3 registration attempts per hour
    message: "Too many registration attempts, please try again later",
  },
  "/feedback": {
    windowMs: 5 * 60 * 1000, // 5 minutes
    maxRequests: 10, // 10 feedback submissions per 5 minutes
    message: "Too many feedback submissions, please try again later",
  },
};

export const rateLimiter = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const clientId = getClientId(req);
  const endpoint = getEndpointPattern(req.path);
  const config = ENDPOINT_CONFIGS[endpoint] || DEFAULT_CONFIG;
  
  const now = Date.now();
  let client = clients.get(clientId);
  
  if (!client) {
    client = { requests: [], blocked: false };
    clients.set(clientId, client);
  }
  
  // Remove old requests outside the window
  client.requests = client.requests.filter(
    (requestTime) => now - requestTime < config.windowMs
  );
  
  // Check if client is currently blocked
  if (client.blocked && client.blockedUntil && now < client.blockedUntil) {
    return res.status(429).json({
      status: "error",
      error: {
        message: config.message,
        code: "RATE_LIMIT_EXCEEDED",
        timestamp: new Date().toISOString(),
        retryAfter: Math.ceil((client.blockedUntil - now) / 1000),
      },
    });
  }
  
  // Reset block status if time has passed
  if (client.blocked && client.blockedUntil && now >= client.blockedUntil) {
    client.blocked = false;
    client.blockedUntil = undefined;
    client.requests = []; // Reset request count
  }
  
  // Check rate limit
  if (client.requests.length >= config.maxRequests) {
    // Block the client
    client.blocked = true;
    client.blockedUntil = now + config.windowMs;
    
    // Log rate limit violation
    console.warn(`Rate limit exceeded for client ${clientId} on ${endpoint}`, {
      clientId,
      endpoint,
      requestCount: client.requests.length,
      maxRequests: config.maxRequests,
      windowMs: config.windowMs,
      ip: req.ip,
      userAgent: req.get("User-Agent"),
    });
    
    return res.status(429).json({
      status: "error",
      error: {
        message: config.message,
        code: "RATE_LIMIT_EXCEEDED",
        timestamp: new Date().toISOString(),
        retryAfter: Math.ceil(config.windowMs / 1000),
      },
    });
  }
  
  // Record this request
  client.requests.push(now);
  
  // Add rate limit headers
  res.set({
    "X-RateLimit-Limit": config.maxRequests.toString(),
    "X-RateLimit-Remaining": (config.maxRequests - client.requests.length).toString(),
    "X-RateLimit-Reset": new Date(now + config.windowMs).toISOString(),
    "X-RateLimit-Window": config.windowMs.toString(),
  });
  
  next();
};

function getClientId(req: Request): string {
  // Use API key if available, otherwise fall back to IP
  const apiKey = req.get("X-API-Key");
  if (apiKey) {
    return `api:${apiKey}`;
  }
  
  // Get real IP address (considering proxies)
  const forwarded = req.get("X-Forwarded-For");
  const ip = forwarded ? forwarded.split(",")[0] : req.ip;
  return `ip:${ip}`;
}

function getEndpointPattern(path: string): string {
  // Match specific patterns for different rate limits
  if (path.includes("/auth/login")) return "/auth/login";
  if (path.includes("/auth/register")) return "/auth/register";
  if (path.includes("/feedback")) return "/feedback";
  
  return "default";
}

// Cleanup function to remove old entries
export const cleanupRateLimit = (): void => {
  const now = Date.now();
  const maxAge = 24 * 60 * 60 * 1000; // 24 hours
  
  for (const [clientId, client] of clients.entries()) {
    // Remove clients with no recent activity
    const lastRequest = Math.max(...client.requests, 0);
    if (now - lastRequest > maxAge) {
      clients.delete(clientId);
    }
  }
};

// Run cleanup every hour
setInterval(cleanupRateLimit, 60 * 60 * 1000);
