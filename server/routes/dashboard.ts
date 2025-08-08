/**
 * Dashboard API routes for analytics and metrics
 */

import { Router, Request, Response } from "express";
import { asyncHandler } from "../middleware/errorHandler";
import { authenticateUser, requireRole } from "../middleware/auth";
import type { ApiResponse } from "@shared/types";

const router = Router();

// Apply authentication to all dashboard routes
router.use(authenticateUser);

// Get dashboard overview metrics
router.get("/overview", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const metrics = {
    totalMembers: 2847,
    activeMembers: 2698,
    newMembersThisMonth: 23,
    memberGrowthRate: 8.2,
    upcomingEvents: 12,
    totalRevenue: 485000,
    revenueGrowth: 12.5,
    avgSatisfactionScore: 4.8,
    satisfactionTrend: 0.3,
    totalFeedback: 347,
    atRiskMembers: 14,
    engagementRate: 89.4,
    lastUpdated: new Date().toISOString(),
  };

  const response: ApiResponse<typeof metrics> = {
    data: metrics,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get recent activity feed
router.get("/activity", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const activities = [
    {
      id: "activity-1",
      type: "member_joined",
      description: "New member Alexander Pemberton III joined",
      user: { name: "Alexander Pemberton III", avatar: "AP" },
      timestamp: "2024-01-20T10:30:00Z",
      metadata: { membershipType: "Platinum Elite" },
    },
    {
      id: "activity-2", 
      type: "event_created",
      description: "Annual Charity Golf Tournament scheduled",
      user: { name: "Events Team", avatar: "ET" },
      timestamp: "2024-01-20T09:15:00Z",
      metadata: { eventDate: "2024-03-15" },
    },
    {
      id: "activity-3",
      type: "feedback_received", 
      description: "5-star review for dining experience",
      user: { name: "Victoria Ashworth", avatar: "VA" },
      timestamp: "2024-01-19T19:45:00Z",
      metadata: { rating: 5, category: "dining" },
    },
  ];

  const response: ApiResponse<typeof activities> = {
    data: activities,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get membership analytics
router.get("/members", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const analytics = {
    breakdown: {
      "Platinum Elite": { count: 145, percentage: 15.2 },
      "Executive Gold": { count: 342, percentage: 35.8 },
      "Standard": { count: 468, percentage: 49.0 },
    },
    trends: [
      { month: "Oct", newMembers: 18, totalMembers: 2756 },
      { month: "Nov", newMembers: 21, totalMembers: 2777 },
      { month: "Dec", newMembers: 47, totalMembers: 2824 },
      { month: "Jan", newMembers: 23, totalMembers: 2847 },
    ],
    retention: {
      rate: 97.2,
      atRisk: 14,
      churned: 3,
    },
    engagement: {
      averageScore: 87.4,
      distribution: {
        high: 65, // 90-100
        medium: 72, // 70-89
        low: 18, // <70
      },
    },
  };

  const response: ApiResponse<typeof analytics> = {
    data: analytics,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get revenue analytics
router.get("/revenue", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const analytics = {
    monthly: {
      current: 485000,
      previous: 432000,
      growth: 12.3,
    },
    breakdown: {
      memberships: { amount: 315250, percentage: 65 },
      dining: { amount: 97000, percentage: 20 },
      events: { amount: 48500, percentage: 10 },
      spa: { amount: 24250, percentage: 5 },
    },
    trends: [
      { month: "Oct", revenue: 398000, target: 420000 },
      { month: "Nov", revenue: 421000, target: 430000 },
      { month: "Dec", revenue: 467000, target: 450000 },
      { month: "Jan", revenue: 485000, target: 460000 },
    ],
    projections: {
      nextMonth: 498000,
      quarterEnd: 1450000,
      yearEnd: 5820000,
    },
  };

  const response: ApiResponse<typeof analytics> = {
    data: analytics,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get satisfaction analytics
router.get("/satisfaction", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const analytics = {
    overall: {
      score: 4.8,
      trend: 0.3,
      totalResponses: 1247,
    },
    byCategory: {
      dining: { score: 4.9, responses: 342 },
      golf: { score: 4.7, responses: 289 },
      spa: { score: 4.8, responses: 156 },
      events: { score: 4.6, responses: 234 },
      staff: { score: 4.9, responses: 426 },
    },
    trends: [
      { month: "Oct", score: 4.5, responses: 89 },
      { month: "Nov", score: 4.6, responses: 94 },
      { month: "Dec", score: 4.7, responses: 112 },
      { month: "Jan", score: 4.8, responses: 127 },
    ],
    sentiment: {
      positive: 89.2,
      neutral: 8.4,
      negative: 2.4,
    },
  };

  const response: ApiResponse<typeof analytics> = {
    data: analytics,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

export { router as dashboardRoutes };
