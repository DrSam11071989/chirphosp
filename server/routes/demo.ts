/**
 * Demo API routes for the Club & Hospitality Intelligence Platform
 * Provides realistic sample data and endpoints for demonstration purposes
 */

import { Router, Request, Response } from "express";
import { asyncHandler } from "../middleware/errorHandler";
import type { ApiResponse, PaginatedResponse } from "@shared/types";

const router = Router();

// Demo data
const demoClubs = [
  {
    id: "club-1",
    name: "Riverside Country Club",
    address: "123 Riverside Drive, Beverly Hills, CA 90210",
    established: 1925,
    status: "Active",
    memberCount: 2847,
    monthlyRevenue: 485000,
    features: ["Golf Course", "Tennis Courts", "Spa", "Fine Dining", "Event Spaces"],
    admin: "Sarah Martinez",
    adminEmail: "sarah.martinez@riverside.club",
    type: "Country Club",
    amenities: ["18-hole Championship Golf Course", "Olympic Pool", "Tennis Academy", "Michelin Star Restaurant"],
    coordinates: { lat: 34.0901, lng: -118.4065 },
  },
  {
    id: "club-2", 
    name: "Oceanview Golf Resort",
    address: "456 Ocean Boulevard, Malibu, CA 90265",
    established: 1963,
    status: "Active",
    memberCount: 1892,
    monthlyRevenue: 325000,
    features: ["Golf Course", "Beach Club", "Marina", "Restaurants"],
    admin: "David Thompson",
    adminEmail: "david.thompson@oceanview.club",
    type: "Golf Club",
    amenities: ["Clifftop Golf Course", "Private Beach", "Yacht Marina", "Sunset Terrace"],
    coordinates: { lat: 34.0259, lng: -118.7798 },
  },
  {
    id: "club-3",
    name: "Metropolitan Tennis Club",
    address: "789 Park Avenue, New York, NY 10021",
    established: 1888,
    status: "Active", 
    memberCount: 1456,
    monthlyRevenue: 275000,
    features: ["Tennis Courts", "Fitness Center", "Rooftop Bar", "Business Center"],
    admin: "Jennifer Chen",
    adminEmail: "jennifer.chen@metro-tennis.club",
    type: "Tennis Club",
    amenities: ["12 Indoor Courts", "Rooftop Skyline Bar", "Executive Fitness Center", "Private Dining"],
    coordinates: { lat: 40.7736, lng: -73.9566 },
  },
];

const demoMembers = [
  {
    id: "member-1",
    name: "Alexander Pemberton III",
    email: "alexander@pemberton.estate",
    phone: "+1 (555) 123-4567",
    membershipType: "Platinum Elite",
    joinDate: "2019-03-15",
    status: "Active",
    tier: "Platinum Elite",
    avatar: "AP",
    lastActivity: "2024-01-20",
    clubId: "club-1",
    engagementScore: 95,
    totalVisits: 247,
    favoriteActivities: ["Golf", "Fine Dining", "Networking Events"],
  },
  {
    id: "member-2",
    name: "Victoria Ashworth",
    email: "victoria.ashworth@global-ventures.com", 
    phone: "+1 (555) 234-5678",
    membershipType: "Executive Gold",
    joinDate: "2020-07-22",
    status: "Active",
    tier: "Executive Gold",
    avatar: "VA",
    lastActivity: "2024-01-19",
    clubId: "club-1",
    engagementScore: 87,
    totalVisits: 189,
    favoriteActivities: ["Spa", "Tennis", "Business Meetings"],
  },
  {
    id: "member-3",
    name: "Charles Wellington IV",
    email: "charles@wellington-holdings.com",
    phone: "+1 (555) 345-6789", 
    membershipType: "Heritage Lifetime",
    joinDate: "2015-01-10",
    status: "Active",
    tier: "Heritage Lifetime",
    avatar: "CW",
    lastActivity: "2024-01-18",
    clubId: "club-1",
    engagementScore: 92,
    totalVisits: 412,
    favoriteActivities: ["Golf", "Wine Tasting", "Board Meetings"],
  },
];

const demoEvents = [
  {
    id: "event-1",
    title: "Annual Charity Golf Tournament",
    description: "Join us for our signature charity event supporting local education initiatives",
    date: "2024-03-15T09:00:00Z",
    location: "Championship Golf Course",
    capacity: 144,
    registeredCount: 127,
    status: "upcoming",
    category: "Golf",
    price: 350,
    organizer: "Events Committee",
    tags: ["Charity", "Golf", "Networking"],
  },
  {
    id: "event-2", 
    title: "Wine & Dine Experience",
    description: "Exclusive wine tasting with renowned sommelier and five-course pairing dinner",
    date: "2024-02-28T18:30:00Z",
    location: "Main Dining Room",
    capacity: 48,
    registeredCount: 48,
    status: "upcoming",
    category: "Dining",
    price: 195,
    organizer: "Culinary Team",
    tags: ["Wine", "Dining", "Premium"],
  },
  {
    id: "event-3",
    title: "Business Leaders Breakfast",
    description: "Monthly networking breakfast for executive members",
    date: "2024-02-20T07:30:00Z", 
    location: "Executive Lounge",
    capacity: 32,
    registeredCount: 28,
    status: "upcoming",
    category: "Business",
    price: 0,
    organizer: "Business Development",
    tags: ["Networking", "Business", "Breakfast"],
  },
];

const demoFeedback = [
  {
    id: "feedback-1",
    memberId: "member-1",
    memberName: "Alexander Pemberton III",
    type: "compliment",
    category: "dining",
    rating: 5,
    comment: "The new chef's tasting menu was absolutely exceptional. Every course was perfectly executed and the wine pairings were spot on.",
    sentiment: { overall: 0.9, confidence: 0.95, emotions: { joy: 0.8, satisfaction: 0.9 }, keywords: ["exceptional", "perfect", "spot on"] },
    tags: ["chef", "tasting menu", "wine pairing"],
    status: "reviewed",
    createdAt: "2024-01-20T19:30:00Z",
  },
  {
    id: "feedback-2",
    memberId: "member-2", 
    memberName: "Victoria Ashworth",
    type: "suggestion",
    category: "facilities",
    rating: 4,
    comment: "The spa facilities are wonderful, but it would be great to have extended hours on weekends for working professionals.",
    sentiment: { overall: 0.6, confidence: 0.8, emotions: { satisfaction: 0.7, desire: 0.6 }, keywords: ["wonderful", "extended hours", "weekends"] },
    tags: ["spa", "hours", "weekend"],
    status: "in_progress",
    createdAt: "2024-01-19T14:15:00Z",
  },
];

const dashboardMetrics = {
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

// Root demo endpoint
router.get("/", asyncHandler(async (req: Request, res: Response) => {
  const response: ApiResponse<any> = {
    data: {
      message: "Club & Hospitality Intelligence Platform Demo API",
      version: "1.0.0",
      endpoints: {
        clubs: "/api/demo/clubs",
        members: "/api/demo/members", 
        events: "/api/demo/events",
        feedback: "/api/demo/feedback",
        dashboard: "/api/demo/dashboard",
        analytics: "/api/demo/analytics",
      },
      authentication: {
        note: "This is a demo API. In production, all endpoints would require proper authentication.",
        demoTokens: {
          admin: "demo-admin-token",
          clubAdmin: "demo-club-admin-token", 
          member: "demo-member-token",
        },
      },
    },
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Clubs endpoint
router.get("/clubs", asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const search = req.query.search as string;

  let filteredClubs = [...demoClubs];

  if (search) {
    filteredClubs = filteredClubs.filter(club => 
      club.name.toLowerCase().includes(search.toLowerCase()) ||
      club.address.toLowerCase().includes(search.toLowerCase())
    );
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedClubs = filteredClubs.slice(startIndex, endIndex);

  const response: PaginatedResponse<typeof demoClubs[0]> = {
    data: paginatedClubs,
    pagination: {
      page,
      limit,
      total: filteredClubs.length,
      totalPages: Math.ceil(filteredClubs.length / limit),
    },
    status: "success",
  };

  res.json(response);
}));

// Single club endpoint
router.get("/clubs/:id", asyncHandler(async (req: Request, res: Response) => {
  const club = demoClubs.find(c => c.id === req.params.id);
  
  if (!club) {
    return res.status(404).json({
      status: "error",
      error: {
        message: "Club not found",
        code: "CLUB_NOT_FOUND",
        timestamp: new Date().toISOString(),
      },
    });
  }

  const response: ApiResponse<typeof club> = {
    data: club,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Members endpoint
router.get("/members", asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const clubId = req.query.clubId as string;

  let filteredMembers = [...demoMembers];

  if (clubId) {
    filteredMembers = filteredMembers.filter(member => member.clubId === clubId);
  }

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

// Events endpoint
router.get("/events", asyncHandler(async (req: Request, res: Response) => {
  const upcoming = req.query.upcoming === "true";
  
  let filteredEvents = [...demoEvents];
  
  if (upcoming) {
    const now = new Date();
    filteredEvents = filteredEvents.filter(event => new Date(event.date) > now);
  }

  const response: ApiResponse<typeof filteredEvents> = {
    data: filteredEvents,
    status: "success", 
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Feedback endpoint
router.get("/feedback", asyncHandler(async (req: Request, res: Response) => {
  const type = req.query.type as string;
  
  let filteredFeedback = [...demoFeedback];
  
  if (type) {
    filteredFeedback = filteredFeedback.filter(feedback => feedback.type === type);
  }

  const response: ApiResponse<typeof filteredFeedback> = {
    data: filteredFeedback,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Dashboard metrics endpoint
router.get("/dashboard", asyncHandler(async (req: Request, res: Response) => {
  const response: ApiResponse<typeof dashboardMetrics> = {
    data: dashboardMetrics,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Analytics endpoint
router.get("/analytics", asyncHandler(async (req: Request, res: Response) => {
  const analytics = {
    membershipTrends: [
      { month: "Jan", newMembers: 45, totalMembers: 2780 },
      { month: "Feb", newMembers: 38, totalMembers: 2818 },
      { month: "Mar", newMembers: 52, totalMembers: 2847 },
    ],
    engagementMetrics: {
      averageVisitsPerMonth: 12.4,
      mostPopularTimes: ["18:00-20:00", "12:00-14:00", "09:00-11:00"],
      topActivities: [
        { activity: "Dining", percentage: 45 },
        { activity: "Golf", percentage: 32 },
        { activity: "Spa", percentage: 18 },
        { activity: "Events", percentage: 15 },
      ],
    },
    satisfactionScores: {
      overall: 4.8,
      byCategory: {
        dining: 4.9,
        golf: 4.7,
        spa: 4.8,
        events: 4.6,
        staff: 4.9,
      },
    },
    revenueAnalytics: {
      monthlyRevenue: 485000,
      yearOverYearGrowth: 12.5,
      revenueBySource: {
        memberships: 65,
        dining: 20,
        events: 10,
        spa: 5,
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

// Submit feedback endpoint (POST)
router.post("/feedback", asyncHandler(async (req: Request, res: Response) => {
  const { memberId, type, category, rating, comment } = req.body;

  // Validate required fields
  if (!memberId || !type || !category || !rating || !comment) {
    return res.status(400).json({
      status: "error",
      error: {
        message: "Missing required fields",
        code: "VALIDATION_ERROR",
        timestamp: new Date().toISOString(),
      },
    });
  }

  // Create new feedback entry
  const newFeedback = {
    id: `feedback-${Date.now()}`,
    memberId,
    memberName: demoMembers.find(m => m.id === memberId)?.name || "Unknown Member",
    type,
    category,
    rating,
    comment,
    sentiment: {
      overall: 0.7,
      confidence: 0.8,
      emotions: { satisfaction: 0.7 },
      keywords: comment.split(" ").slice(0, 3),
    },
    tags: [],
    status: "new",
    createdAt: new Date().toISOString(),
  };

  const response: ApiResponse<typeof newFeedback> = {
    data: newFeedback,
    status: "success",
    message: "Feedback submitted successfully",
    timestamp: new Date().toISOString(),
  };

  res.status(201).json(response);
}));

export { router as demoRoutes };
