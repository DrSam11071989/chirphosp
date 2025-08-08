import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import DOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';
import xss from 'xss';

// Initialize DOMPurify with JSDOM for server-side use
const window = new JSDOM('').window;
const purify = DOMPurify(window);

/**
 * OWASP-compliant security middleware for input sanitization and validation
 */
export const securityMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // Set security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  
  // Remove server signature
  res.removeHeader('X-Powered-By');
  
  // Sanitize request body recursively
  if (req.body && typeof req.body === 'object') {
    sanitizeObject(req.body);
  }
  
  // Sanitize query parameters
  if (req.query && typeof req.query === 'object') {
    sanitizeObject(req.query);
  }
  
  next();
};

/**
 * Recursively sanitize an object to prevent XSS attacks
 */
function sanitizeObject(obj: any): void {
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      if (typeof obj[key] === 'string') {
        // Use both DOMPurify and XSS for comprehensive protection
        obj[key] = purify.sanitize(obj[key]);
        obj[key] = xss(obj[key], {
          whiteList: {}, // No HTML tags allowed by default
          stripIgnoreTag: true,
          stripIgnoreTagBody: ['script'],
        });
      } else if (typeof obj[key] === 'object' && obj[key] !== null) {
        sanitizeObject(obj[key]);
      }
    }
  }
}

/**
 * Enhanced rate limiter for authentication endpoints
 */
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 login attempts per windowMs
  message: {
    success: false,
    message: 'Too many login attempts, please try again later.',
    code: 'AUTH_RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // Don't count successful requests
});

/**
 * Strict rate limiter for sensitive operations
 */
export const strictRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // limit each IP to 10 requests per hour
  message: {
    success: false,
    message: 'Rate limit exceeded for sensitive operations.',
    code: 'STRICT_RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Middleware to validate Content-Type for POST/PUT requests
 */
export const validateContentType = (req: Request, res: Response, next: NextFunction): void => {
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    const contentType = req.get('Content-Type');
    if (!contentType || !contentType.includes('application/json')) {
      res.status(400).json({
        success: false,
        message: 'Content-Type must be application/json',
        code: 'INVALID_CONTENT_TYPE'
      });
      return;
    }
  }
  next();
};

/**
 * Middleware to prevent common injection attacks
 */
export const preventInjection = (req: Request, res: Response, next: NextFunction): void => {
  const suspicious_patterns = [
    /(\<|\%3C)script(.|\n)*?(\>|\%3E)/gi,
    /(\<|\%3C)iframe(.|\n)*?(\>|\%3E)/gi,
    /(\<|\%3C)object(.|\n)*?(\>|\%3E)/gi,
    /(\<|\%3C)embed(.|\n)*?(\>|\%3E)/gi,
    /(\<|\%3C)applet(.|\n)*?(\>|\%3E)/gi,
    /javascript:/gi,
    /vbscript:/gi,
    /onload=/gi,
    /onerror=/gi,
    /onclick=/gi,
    /onmouseover=/gi,
    /eval\(/gi,
    /expression\(/gi,
    /setTimeout\(/gi,
    /setInterval\(/gi,
  ];
  
  const checkForSuspiciousContent = (obj: any, path = ''): boolean => {
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const currentPath = path ? `${path}.${key}` : key;
        if (typeof obj[key] === 'string') {
          for (const pattern of suspicious_patterns) {
            if (pattern.test(obj[key])) {
              console.warn(`Suspicious pattern detected in ${currentPath}:`, obj[key]);
              return true;
            }
          }
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
          if (checkForSuspiciousContent(obj[key], currentPath)) {
            return true;
          }
        }
      }
    }
    return false;
  };
  
  // Check request body
  if (req.body && checkForSuspiciousContent(req.body)) {
    res.status(400).json({
      success: false,
      message: 'Request contains potentially malicious content',
      code: 'SUSPICIOUS_CONTENT_DETECTED'
    });
    return;
  }
  
  // Check query parameters
  if (req.query && checkForSuspiciousContent(req.query)) {
    res.status(400).json({
      success: false,
      message: 'Query contains potentially malicious content',
      code: 'SUSPICIOUS_QUERY_DETECTED'
    });
    return;
  }
  
  next();
};

/**
 * Middleware to log security events
 */
export const logSecurityEvent = (eventType: string, details: any) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    console.warn(`SECURITY EVENT: ${eventType}`, {
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      url: req.originalUrl,
      method: req.method,
      details,
      timestamp: new Date().toISOString(),
    });
    next();
  };
};

export default {
  securityMiddleware,
  authRateLimit,
  strictRateLimit,
  validateContentType,
  preventInjection,
  logSecurityEvent,
};
