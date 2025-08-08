/**
 * Authentication and authorization middleware
 * Handles API key validation and user authentication
 */

import { Request, Response, NextFunction } from "express";
import { AppError } from "./errorHandler";

// Extend Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
        email: string;
        permissions: string[];
      };
      apiKey?: string;
    }
  }
}

// Valid API keys for demo purposes
const VALID_API_KEYS = new Set([
  process.env.API_KEY || "chirp-demo-key-2024",
  "demo-api-key",
  "development-key",
]);

export const validateApiKey = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Skip API key validation for health checks
  if (req.path.startsWith("/health")) {
    return next();
  }

  const apiKey = req.get("X-API-Key") || req.get("Authorization")?.replace("Bearer ", "");

  if (!apiKey) {
    throw new AppError(
      "API key is required. Please include X-API-Key header",
      401,
      "MISSING_API_KEY"
    );
  }

  if (!VALID_API_KEYS.has(apiKey)) {
    throw new AppError(
      "Invalid API key",
      401,
      "INVALID_API_KEY"
    );
  }

  req.apiKey = apiKey;
  next();
};

export const authenticateUser = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.get("Authorization");
  
  if (!authHeader?.startsWith("Bearer ")) {
    throw new AppError(
      "Authentication token is required",
      401,
      "MISSING_AUTH_TOKEN"
    );
  }

  const token = authHeader.replace("Bearer ", "");
  
  try {
    // In a real app, you would verify JWT token here
    // For demo purposes, we'll decode a simple token format
    const decoded = decodeToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    throw new AppError(
      "Invalid authentication token",
      401,
      "INVALID_AUTH_TOKEN"
    );
  }
};

export const requireRole = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AppError(
        "Authentication required",
        401,
        "AUTHENTICATION_REQUIRED"
      );
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(
        "Insufficient permissions",
        403,
        "INSUFFICIENT_PERMISSIONS",
        { requiredRoles: allowedRoles, userRole: req.user.role }
      );
    }

    next();
  };
};

export const requirePermission = (permission: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AppError(
        "Authentication required",
        401,
        "AUTHENTICATION_REQUIRED"
      );
    }

    if (!req.user.permissions.includes(permission)) {
      throw new AppError(
        "Insufficient permissions",
        403,
        "INSUFFICIENT_PERMISSIONS",
        { requiredPermission: permission, userPermissions: req.user.permissions }
      );
    }

    next();
  };
};

// Simple token decoder for demo purposes
function decodeToken(token: string): any {
  try {
    // In demo mode, accept hardcoded tokens
    const demoTokens: Record<string, any> = {
      "demo-admin-token": {
        id: "admin-1",
        role: "chirp-admin",
        email: "admin@chirp.com",
        permissions: ["*"],
      },
      "demo-club-admin-token": {
        id: "club-admin-1",
        role: "club-admin",
        email: "sarah.martinez@riverside.club",
        permissions: ["club.read", "club.write", "members.read", "members.write", "analytics.read"],
      },
      "demo-member-token": {
        id: "member-1",
        role: "club-member",
        email: "alexander@pemberton.estate",
        permissions: ["profile.read", "profile.write", "events.read", "feedback.write"],
      },
    };

    if (demoTokens[token]) {
      return demoTokens[token];
    }

    // For real JWT implementation, use a library like jsonwebtoken
    // const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    // return decoded;
    
    throw new Error("Invalid token");
  } catch (error) {
    throw new AppError(
      "Invalid token format",
      401,
      "INVALID_TOKEN_FORMAT"
    );
  }
}

export const generateDemoToken = (userType: "admin" | "club-admin" | "member"): string => {
  const tokenMap = {
    admin: "demo-admin-token",
    "club-admin": "demo-club-admin-token",
    member: "demo-member-token",
  };
  
  return tokenMap[userType];
};
