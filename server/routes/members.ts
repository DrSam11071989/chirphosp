/**
 * Member management API routes
 */

import { Router, Request, Response } from "express";
import { asyncHandler, AppError } from "../middleware/errorHandler";
import { authenticateUser, requireRole } from "../middleware/auth";
import type { ApiResponse, PaginatedResponse } from "@shared/types";

const router = Router();

// Apply authentication to all member routes
router.use(authenticateUser);

// Demo member data
const demoMembers = [
  {
    id: "member-1",
    name: "Alexander Pemberton III",
    email: "alexander@pemberton.estate",
    phone: "+1 (555) 123-4567",
    membershipType: "Platinum Elite",
    joinDate: "2019-03-15T00:00:00Z",
    status: "Active",
    tier: "Platinum Elite",
    avatar: "AP",
    lastActivity: "2024-01-20T14:30:00Z",
    clubId: "club-1",
    profile: {
      address: "123 Estate Drive, Beverly Hills, CA 90210",
      emergencyContact: {
        name: "Victoria Pemberton",
        phone: "+1 (555) 123-4568",
        relationship: "Spouse",
      },
      interests: ["Golf", "Fine Dining", "Wine Collection", "Networking"],
      preferences: {
        communicationMethod: "email",
        notifications: {
          events: true,
          dining: true,
          marketing: false,
          system: true,
        },
      },
    },
    engagement: {
      score: 95,
      totalVisits: 247,
      avgVisitsPerMonth: 12.4,
      favoriteActivities: ["Golf", "Fine Dining", "Networking Events"],
      riskLevel: "low",
      lastVisit: "2024-01-20T14:30:00Z",
    },
  },
  {
    id: "member-2",
    name: "Victoria Ashworth",
    email: "victoria.ashworth@global-ventures.com",
    phone: "+1 (555) 234-5678",
    membershipType: "Executive Gold",
    joinDate: "2020-07-22T00:00:00Z",
    status: "Active",
    tier: "Executive Gold",
    avatar: "VA",
    lastActivity: "2024-01-19T16:45:00Z",
    clubId: "club-1",
    profile: {
      address: "456 Corporate Plaza, Century City, CA 90067",
      emergencyContact: {
        name: "Michael Ashworth",
        phone: "+1 (555) 234-5679",
        relationship: "Spouse",
      },
      interests: ["Tennis", "Spa Services", "Business Networking", "Wellness"],
      preferences: {
        communicationMethod: "email",
        notifications: {
          events: true,
          dining: false,
          marketing: false,
          system: true,
        },
      },
    },
    engagement: {
      score: 87,
      totalVisits: 189,
      avgVisitsPerMonth: 9.2,
      favoriteActivities: ["Spa", "Tennis", "Business Meetings"],
      riskLevel: "low",
      lastVisit: "2024-01-19T16:45:00Z",
    },
  },
  {
    id: "member-3",
    name: "Charles Wellington IV",
    email: "charles@wellington-holdings.com",
    phone: "+1 (555) 345-6789",
    membershipType: "Heritage Lifetime",
    joinDate: "2015-01-10T00:00:00Z",
    status: "Active",
    tier: "Heritage Lifetime",
    avatar: "CW",
    lastActivity: "2024-01-18T11:15:00Z",
    clubId: "club-1",
    profile: {
      address: "789 Heritage Lane, Bel Air, CA 90077",
      emergencyContact: {
        name: "Eleanor Wellington",
        phone: "+1 (555) 345-6790",
        relationship: "Wife",
      },
      interests: ["Golf", "Wine Tasting", "Classical Music", "Art Collection"],
      preferences: {
        communicationMethod: "phone",
        notifications: {
          events: true,
          dining: true,
          marketing: true,
          system: true,
        },
      },
    },
    engagement: {
      score: 92,
      totalVisits: 412,
      avgVisitsPerMonth: 15.8,
      favoriteActivities: ["Golf", "Wine Tasting", "Board Meetings"],
      riskLevel: "low",
      lastVisit: "2024-01-18T11:15:00Z",
    },
  },
];

// Get all members with pagination and filtering
router.get("/", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const search = req.query.search as string;
  const status = req.query.status as string;
  const tier = req.query.tier as string;

  let filteredMembers = [...demoMembers];

  // Apply filters
  if (search) {
    filteredMembers = filteredMembers.filter(member =>
      member.name.toLowerCase().includes(search.toLowerCase()) ||
      member.email.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (status) {
    filteredMembers = filteredMembers.filter(member => member.status === status);
  }

  if (tier) {
    filteredMembers = filteredMembers.filter(member => member.tier === tier);
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedMembers = filteredMembers.slice(startIndex, endIndex);

  const response: PaginatedResponse<typeof demoMembers[0]> = {
    data: paginatedMembers,
    pagination: {
      page,
      limit,
      total: filteredMembers.length,
      totalPages: Math.ceil(filteredMembers.length / limit),
    },
    status: "success",
  };

  res.json(response);
}));

// Get member by ID
router.get("/:id", asyncHandler(async (req: Request, res: Response) => {
  const memberId = req.params.id;
  const member = demoMembers.find(m => m.id === memberId);

  if (!member) {
    throw new AppError(
      "Member not found",
      404,
      "MEMBER_NOT_FOUND"
    );
  }

  // Check if user can access this member
  if (req.user?.role === "club-member" && req.user.id !== memberId) {
    throw new AppError(
      "Access denied",
      403,
      "ACCESS_DENIED"
    );
  }

  const response: ApiResponse<typeof member> = {
    data: member,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Update member profile
router.put("/:id", asyncHandler(async (req: Request, res: Response) => {
  const memberId = req.params.id;
  const updates = req.body;

  // Check if user can update this member
  if (req.user?.role === "club-member" && req.user.id !== memberId) {
    throw new AppError(
      "Access denied",
      403,
      "ACCESS_DENIED"
    );
  }

  const member = demoMembers.find(m => m.id === memberId);
  if (!member) {
    throw new AppError(
      "Member not found",
      404,
      "MEMBER_NOT_FOUND"
    );
  }

  // In a real app, you would update the database here
  const updatedMember = { ...member, ...updates };

  const response: ApiResponse<typeof updatedMember> = {
    data: updatedMember,
    status: "success",
    message: "Member profile updated successfully",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get member activity history
router.get("/:id/activity", asyncHandler(async (req: Request, res: Response) => {
  const memberId = req.params.id;
  
  // Check if user can access this member's activity
  if (req.user?.role === "club-member" && req.user.id !== memberId) {
    throw new AppError(
      "Access denied",
      403,
      "ACCESS_DENIED"
    );
  }

  const activities = [
    {
      id: "activity-1",
      type: "visit",
      description: "Golf round with business associates",
      location: "Championship Golf Course",
      timestamp: "2024-01-20T14:30:00Z",
      duration: 240, // minutes
    },
    {
      id: "activity-2",
      type: "dining",
      description: "Lunch at Main Dining Room",
      location: "Main Dining Room",
      timestamp: "2024-01-19T12:00:00Z",
      duration: 90,
    },
    {
      id: "activity-3",
      type: "event",
      description: "Wine Tasting Event",
      location: "Wine Cellar",
      timestamp: "2024-01-18T18:00:00Z",
      duration: 120,
    },
  ];

  const response: ApiResponse<typeof activities> = {
    data: activities,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get member engagement analytics
router.get("/:id/engagement", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const memberId = req.params.id;
  const member = demoMembers.find(m => m.id === memberId);

  if (!member) {
    throw new AppError(
      "Member not found",
      404,
      "MEMBER_NOT_FOUND"
    );
  }

  const engagement = {
    ...member.engagement,
    monthlyTrend: [
      { month: "Nov", visits: 8, score: 88 },
      { month: "Dec", visits: 12, score: 92 },
      { month: "Jan", visits: 15, score: 95 },
    ],
    recommendations: [
      "Invite to upcoming Golf Tournament",
      "Offer wine cellar tour based on interests",
      "Suggest networking events",
    ],
    riskFactors: [],
  };

  const response: ApiResponse<typeof engagement> = {
    data: engagement,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get member statistics
router.get("/stats/overview", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const stats = {
    total: demoMembers.length,
    active: demoMembers.filter(m => m.status === "Active").length,
    byTier: {
      "Platinum Elite": demoMembers.filter(m => m.tier === "Platinum Elite").length,
      "Executive Gold": demoMembers.filter(m => m.tier === "Executive Gold").length,
      "Heritage Lifetime": demoMembers.filter(m => m.tier === "Heritage Lifetime").length,
    },
    avgEngagementScore: Math.round(
      demoMembers.reduce((sum, m) => sum + m.engagement.score, 0) / demoMembers.length
    ),
    newThisMonth: 3,
    atRisk: demoMembers.filter(m => m.engagement.riskLevel === "high").length,
  };

  const response: ApiResponse<typeof stats> = {
    data: stats,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

export { router as memberRoutes };
