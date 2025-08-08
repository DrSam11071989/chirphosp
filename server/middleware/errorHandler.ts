/**
 * Comprehensive error handling middleware for the API
 * Provides consistent error responses and logging
 */

import { Request, Response, NextFunction } from "express";
import type { ApiError } from "@shared/types";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;
  public readonly details?: Record<string, unknown>;

  constructor(
    message: string,
    statusCode: number = 500,
    code: string = "INTERNAL_ERROR",
    details?: Record<string, unknown>
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    this.details = details;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  error: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Default error values
  let statusCode = 500;
  let code = "INTERNAL_ERROR";
  let message = "An unexpected error occurred";
  let details: Record<string, unknown> | undefined;

  // Handle custom AppError
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    code = error.code;
    message = error.message;
    details = error.details;
  }
  // Handle validation errors
  else if (error.name === "ValidationError") {
    statusCode = 400;
    code = "VALIDATION_ERROR";
    message = "Validation failed";
    details = { validation: error.message };
  }
  // Handle JWT errors
  else if (error.name === "JsonWebTokenError") {
    statusCode = 401;
    code = "INVALID_TOKEN";
    message = "Invalid authentication token";
  }
  else if (error.name === "TokenExpiredError") {
    statusCode = 401;
    code = "TOKEN_EXPIRED";
    message = "Authentication token has expired";
  }
  // Handle MongoDB/Database errors
  else if (error.name === "CastError") {
    statusCode = 400;
    code = "INVALID_ID";
    message = "Invalid resource ID";
  }
  else if (error.name === "MongoServerError" && (error as any).code === 11000) {
    statusCode = 409;
    code = "DUPLICATE_RESOURCE";
    message = "Resource already exists";
  }

  // Log error for monitoring
  console.error(`[${new Date().toISOString()}] ${req.method} ${req.path}`, {
    error: {
      name: error.name,
      message: error.message,
      stack: error.stack,
      statusCode,
      code,
    },
    request: {
      ip: req.ip,
      userAgent: req.get("User-Agent"),
      headers: req.headers,
      body: req.body,
      params: req.params,
      query: req.query,
    },
  });

  // Create error response
  const errorResponse: ApiError = {
    message,
    code,
    timestamp: new Date().toISOString(),
  };

  // Include details in development
  if (process.env.NODE_ENV === "development") {
    errorResponse.details = {
      ...details,
      stack: error.stack,
      originalError: error.message,
    };
  } else if (details) {
    errorResponse.details = details;
  }

  // Send error response
  res.status(statusCode).json({
    status: "error",
    error: errorResponse,
  });
};

// Async error wrapper
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// 404 handler
export const notFoundHandler = (req: Request, res: Response) => {
  throw new AppError(
    `Route ${req.method} ${req.originalUrl} not found`,
    404,
    "ROUTE_NOT_FOUND"
  );
};
