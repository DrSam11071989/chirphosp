/**
 * Feedback management API routes
 */

import { Router, Request, Response } from "express";
import { asyncHandler, AppError } from "../middleware/errorHandler";
import { authenticateUser, requireRole } from "../middleware/auth";
import type { ApiResponse, PaginatedResponse } from "@shared/types";

const router = Router();

// Apply authentication to all feedback routes
router.use(authenticateUser);

// Demo feedback data
const demoFeedback = [
  {
    id: "feedback-1",
    memberId: "member-1",
    memberName: "Alexander Pemberton III",
    type: "compliment",
    category: "dining",
    rating: 5,
    comment: "The new chef's tasting menu was absolutely exceptional. Every course was perfectly executed and the wine pairings were spot on.",
    sentiment: {
      overall: 0.9,
      confidence: 0.95,
      emotions: { joy: 0.8, satisfaction: 0.9 },
      keywords: ["exceptional", "perfect", "spot on"],
    },
    tags: ["chef", "tasting menu", "wine pairing"],
    status: "reviewed",
    response: {
      id: "response-1",
      staffId: "staff-1",
      staffName: "Chef Marcus Williams",
      message: "Thank you so much for your kind words! We're delighted you enjoyed the new tasting menu.",
      respondedAt: "2024-01-21T10:00:00Z",
    },
    createdAt: "2024-01-20T19:30:00Z",
    updatedAt: "2024-01-21T10:00:00Z",
  },
  {
    id: "feedback-2",
    memberId: "member-2",
    memberName: "Victoria Ashworth",
    type: "suggestion",
    category: "facilities",
    rating: 4,
    comment: "The spa facilities are wonderful, but it would be great to have extended hours on weekends for working professionals.",
    sentiment: {
      overall: 0.6,
      confidence: 0.8,
      emotions: { satisfaction: 0.7, desire: 0.6 },
      keywords: ["wonderful", "extended hours", "weekends"],
    },
    tags: ["spa", "hours", "weekend"],
    status: "in_progress",
    createdAt: "2024-01-19T14:15:00Z",
    updatedAt: "2024-01-19T14:15:00Z",
  },
  {
    id: "feedback-3",
    memberId: "member-3",
    memberName: "Charles Wellington IV",
    type: "complaint",
    category: "golf",
    rating: 2,
    comment: "The greens on hole 7 were in poor condition during my round yesterday. This needs attention.",
    sentiment: {
      overall: -0.4,
      confidence: 0.9,
      emotions: { frustration: 0.6, disappointment: 0.7 },
      keywords: ["poor condition", "needs attention"],
    },
    tags: ["greens", "hole 7", "maintenance"],
    status: "new",
    createdAt: "2024-01-18T16:45:00Z",
    updatedAt: "2024-01-18T16:45:00Z",
  },
];

// Get all feedback with pagination and filtering
router.get("/", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const type = req.query.type as string;
  const category = req.query.category as string;
  const status = req.query.status as string;
  const rating = req.query.rating as string;

  let filteredFeedback = [...demoFeedback];

  // Apply filters
  if (type) {
    filteredFeedback = filteredFeedback.filter(f => f.type === type);
  }

  if (category) {
    filteredFeedback = filteredFeedback.filter(f => f.category === category);
  }

  if (status) {
    filteredFeedback = filteredFeedback.filter(f => f.status === status);
  }

  if (rating) {
    const ratingNum = parseInt(rating);
    filteredFeedback = filteredFeedback.filter(f => f.rating === ratingNum);
  }

  // Sort by creation date (newest first)
  filteredFeedback.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedFeedback = filteredFeedback.slice(startIndex, endIndex);

  const response: PaginatedResponse<typeof demoFeedback[0]> = {
    data: paginatedFeedback,
    pagination: {
      page,
      limit,
      total: filteredFeedback.length,
      totalPages: Math.ceil(filteredFeedback.length / limit),
    },
    status: "success",
  };

  res.json(response);
}));

// Get feedback by ID
router.get("/:id", asyncHandler(async (req: Request, res: Response) => {
  const feedbackId = req.params.id;
  const feedback = demoFeedback.find(f => f.id === feedbackId);

  if (!feedback) {
    throw new AppError(
      "Feedback not found",
      404,
      "FEEDBACK_NOT_FOUND"
    );
  }

  // Check if user can access this feedback
  if (req.user?.role === "club-member" && req.user.id !== feedback.memberId) {
    throw new AppError(
      "Access denied",
      403,
      "ACCESS_DENIED"
    );
  }

  const response: ApiResponse<typeof feedback> = {
    data: feedback,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Submit new feedback
router.post("/", asyncHandler(async (req: Request, res: Response) => {
  const { type, category, rating, comment } = req.body;

  // Validate required fields
  if (!type || !category || !rating || !comment) {
    throw new AppError(
      "Missing required fields: type, category, rating, comment",
      400,
      "VALIDATION_ERROR"
    );
  }

  if (rating < 1 || rating > 5) {
    throw new AppError(
      "Rating must be between 1 and 5",
      400,
      "INVALID_RATING"
    );
  }

  // Create new feedback
  const newFeedback = {
    id: `feedback-${Date.now()}`,
    memberId: req.user?.id || "unknown",
    memberName: req.user?.name || "Unknown Member",
    type,
    category,
    rating,
    comment,
    sentiment: {
      overall: rating >= 4 ? 0.7 : rating >= 3 ? 0.1 : -0.3,
      confidence: 0.8,
      emotions: rating >= 4 ? { satisfaction: 0.8 } : { disappointment: 0.6 },
      keywords: comment.split(" ").slice(0, 3),
    },
    tags: [],
    status: "new",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const response: ApiResponse<typeof newFeedback> = {
    data: newFeedback,
    status: "success",
    message: "Feedback submitted successfully",
    timestamp: new Date().toISOString(),
  };

  res.status(201).json(response);
}));

// Update feedback status
router.patch("/:id/status", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const feedbackId = req.params.id;
  const { status } = req.body;

  const validStatuses = ["new", "reviewed", "in_progress", "resolved", "closed"];
  if (!validStatuses.includes(status)) {
    throw new AppError(
      "Invalid status",
      400,
      "INVALID_STATUS"
    );
  }

  const feedback = demoFeedback.find(f => f.id === feedbackId);
  if (!feedback) {
    throw new AppError(
      "Feedback not found",
      404,
      "FEEDBACK_NOT_FOUND"
    );
  }

  // In a real app, you would update the database here
  const updatedFeedback = {
    ...feedback,
    status,
    updatedAt: new Date().toISOString(),
  };

  const response: ApiResponse<typeof updatedFeedback> = {
    data: updatedFeedback,
    status: "success",
    message: "Feedback status updated successfully",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Add response to feedback
router.post("/:id/response", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const feedbackId = req.params.id;
  const { message } = req.body;

  if (!message) {
    throw new AppError(
      "Response message is required",
      400,
      "MISSING_MESSAGE"
    );
  }

  const feedback = demoFeedback.find(f => f.id === feedbackId);
  if (!feedback) {
    throw new AppError(
      "Feedback not found",
      404,
      "FEEDBACK_NOT_FOUND"
    );
  }

  const response_obj = {
    id: `response-${Date.now()}`,
    staffId: req.user?.id || "staff-unknown",
    staffName: req.user?.name || "Staff Member",
    message,
    respondedAt: new Date().toISOString(),
  };

  // In a real app, you would update the database here
  const updatedFeedback = {
    ...feedback,
    response: response_obj,
    status: "reviewed",
    updatedAt: new Date().toISOString(),
  };

  const response: ApiResponse<typeof updatedFeedback> = {
    data: updatedFeedback,
    status: "success",
    message: "Response added successfully",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get feedback analytics
router.get("/stats/overview", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const stats = {
    total: demoFeedback.length,
    byType: {
      compliment: demoFeedback.filter(f => f.type === "compliment").length,
      suggestion: demoFeedback.filter(f => f.type === "suggestion").length,
      complaint: demoFeedback.filter(f => f.type === "complaint").length,
      review: demoFeedback.filter(f => f.type === "review").length,
    },
    byStatus: {
      new: demoFeedback.filter(f => f.status === "new").length,
      reviewed: demoFeedback.filter(f => f.status === "reviewed").length,
      in_progress: demoFeedback.filter(f => f.status === "in_progress").length,
      resolved: demoFeedback.filter(f => f.status === "resolved").length,
    },
    averageRating: Math.round(
      (demoFeedback.reduce((sum, f) => sum + f.rating, 0) / demoFeedback.length) * 10
    ) / 10,
    sentimentDistribution: {
      positive: demoFeedback.filter(f => f.sentiment.overall > 0.3).length,
      neutral: demoFeedback.filter(f => f.sentiment.overall >= -0.3 && f.sentiment.overall <= 0.3).length,
      negative: demoFeedback.filter(f => f.sentiment.overall < -0.3).length,
    },
  };

  const response: ApiResponse<typeof stats> = {
    data: stats,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

export { router as feedbackRoutes };
