/**
 * Clubs management API routes for multi-club administration
 */

import { Router, Request, Response } from "express";
import { asyncHandler, AppError } from "../middleware/errorHandler";
import { authenticateUser, requireRole } from "../middleware/auth";
import type { ApiResponse, PaginatedResponse } from "@shared/types";

const router = Router();

// Apply authentication to all club routes
router.use(authenticateUser);
router.use(requireRole("chirp-admin")); // Only platform admins can manage clubs

// Demo clubs data
const demoClubs = [
  {
    id: "club-1",
    name: "Riverside Country Club",
    address: "123 Riverside Drive, Beverly Hills, CA 90210",
    established: 1925,
    status: "Active",
    memberCount: 2847,
    staffCount: 156,
    monthlyRevenue: 485000,
    operatingCosts: 342000,
    profitMargin: 29.5,
    features: ["Golf Course", "Tennis Courts", "Spa", "Fine Dining", "Event Spaces"],
    admin: "Sarah Martinez",
    adminEmail: "sarah.martinez@riverside.club",
    adminPhone: "+1 (555) 123-4567",
    type: "Country Club",
    amenities: [
      "18-hole Championship Golf Course",
      "Olympic Swimming Pool", 
      "Tennis Academy with 8 courts",
      "Full-service Spa & Wellness Center",
      "Michelin Star Restaurant",
      "Private Event Spaces",
      "Wine Cellar & Tasting Room",
      "Pro Shop & Equipment Rental",
    ],
    coordinates: { lat: 34.0901, lng: -118.4065 },
    subscription: {
      plan: "Premium",
      monthlyFee: 2500,
      features: ["Advanced Analytics", "AI Insights", "Priority Support"],
      billingCycle: "monthly",
      nextBilling: "2024-02-01T00:00:00Z",
    },
    integrations: {
      jonas: { connected: true, lastSync: "2024-01-20T08:00:00Z" },
      foretees: { connected: true, lastSync: "2024-01-20T07:30:00Z" },
      powerbi: { connected: true, lastSync: "2024-01-20T06:00:00Z" },
      pacesetter: { connected: false, lastSync: null },
    },
    performance: {
      memberSatisfaction: 4.8,
      retentionRate: 97.2,
      engagementScore: 89.4,
      revenueGrowth: 12.5,
      operationalEfficiency: 87.3,
    },
    lastUpdated: "2024-01-20T14:30:00Z",
  },
  {
    id: "club-2",
    name: "Oceanview Golf Resort",
    address: "456 Ocean Boulevard, Malibu, CA 90265",
    established: 1963,
    status: "Active",
    memberCount: 1892,
    staffCount: 98,
    monthlyRevenue: 325000,
    operatingCosts: 245000,
    profitMargin: 24.6,
    features: ["Golf Course", "Beach Club", "Marina", "Restaurants"],
    admin: "David Thompson",
    adminEmail: "david.thompson@oceanview.club",
    adminPhone: "+1 (555) 234-5678",
    type: "Golf Club",
    amenities: [
      "Championship Clifftop Golf Course",
      "Private Beach Access",
      "Full-service Marina",
      "Oceanview Restaurant & Bar",
      "Sunset Terrace for Events",
      "Pro Shop & Lessons",
      "Beach Cabanas",
      "Water Sports Equipment",
    ],
    coordinates: { lat: 34.0259, lng: -118.7798 },
    subscription: {
      plan: "Standard",
      monthlyFee: 1800,
      features: ["Core Analytics", "Standard Support"],
      billingCycle: "monthly",
      nextBilling: "2024-02-03T00:00:00Z",
    },
    integrations: {
      jonas: { connected: true, lastSync: "2024-01-19T20:00:00Z" },
      foretees: { connected: true, lastSync: "2024-01-19T19:30:00Z" },
      powerbi: { connected: false, lastSync: null },
      pacesetter: { connected: false, lastSync: null },
    },
    performance: {
      memberSatisfaction: 4.6,
      retentionRate: 94.8,
      engagementScore: 82.1,
      revenueGrowth: 8.7,
      operationalEfficiency: 83.5,
    },
    lastUpdated: "2024-01-19T16:45:00Z",
  },
  {
    id: "club-3",
    name: "Metropolitan Tennis Club",
    address: "789 Park Avenue, New York, NY 10021",
    established: 1888,
    status: "Active",
    memberCount: 1456,
    staffCount: 67,
    monthlyRevenue: 275000,
    operatingCosts: 198000,
    profitMargin: 28.0,
    features: ["Tennis Courts", "Fitness Center", "Rooftop Bar", "Business Center"],
    admin: "Jennifer Chen",
    adminEmail: "jennifer.chen@metro-tennis.club",
    adminPhone: "+1 (555) 345-6789",
    type: "Tennis Club",
    amenities: [
      "12 Indoor Tennis Courts",
      "Rooftop Skyline Bar & Restaurant",
      "Executive Fitness Center",
      "Private Dining Rooms",
      "Business Center & Meeting Rooms",
      "Pro Shop & Equipment",
      "Locker Rooms & Saunas",
      "Valet Parking",
    ],
    coordinates: { lat: 40.7736, lng: -73.9566 },
    subscription: {
      plan: "Premium",
      monthlyFee: 2200,
      features: ["Advanced Analytics", "AI Insights", "Priority Support"],
      billingCycle: "monthly",
      nextBilling: "2024-02-05T00:00:00Z",
    },
    integrations: {
      jonas: { connected: true, lastSync: "2024-01-20T09:15:00Z" },
      foretees: { connected: false, lastSync: null },
      powerbi: { connected: true, lastSync: "2024-01-20T08:45:00Z" },
      pacesetter: { connected: true, lastSync: "2024-01-20T08:00:00Z" },
    },
    performance: {
      memberSatisfaction: 4.7,
      retentionRate: 96.3,
      engagementScore: 85.7,
      revenueGrowth: 15.2,
      operationalEfficiency: 89.1,
    },
    lastUpdated: "2024-01-20T11:20:00Z",
  },
];

// Get all clubs with pagination and filtering
router.get("/", asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const search = req.query.search as string;
  const status = req.query.status as string;
  const type = req.query.type as string;
  const plan = req.query.plan as string;

  let filteredClubs = [...demoClubs];

  // Apply filters
  if (search) {
    filteredClubs = filteredClubs.filter(club =>
      club.name.toLowerCase().includes(search.toLowerCase()) ||
      club.address.toLowerCase().includes(search.toLowerCase()) ||
      club.admin.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (status) {
    filteredClubs = filteredClubs.filter(club => club.status === status);
  }

  if (type) {
    filteredClubs = filteredClubs.filter(club => club.type === type);
  }

  if (plan) {
    filteredClubs = filteredClubs.filter(club => club.subscription.plan === plan);
  }

  // Sort by member count (largest first)
  filteredClubs.sort((a, b) => b.memberCount - a.memberCount);

  // Pagination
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

// Get club by ID
router.get("/:id", asyncHandler(async (req: Request, res: Response) => {
  const clubId = req.params.id;
  const club = demoClubs.find(c => c.id === clubId);

  if (!club) {
    throw new AppError(
      "Club not found",
      404,
      "CLUB_NOT_FOUND"
    );
  }

  const response: ApiResponse<typeof club> = {
    data: club,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Create new club
router.post("/", asyncHandler(async (req: Request, res: Response) => {
  const {
    name,
    address,
    established,
    type,
    adminName,
    adminEmail,
    adminPhone,
    features,
    amenities,
    subscriptionPlan,
  } = req.body;

  // Validate required fields
  if (!name || !address || !type || !adminName || !adminEmail) {
    throw new AppError(
      "Missing required fields: name, address, type, adminName, adminEmail",
      400,
      "VALIDATION_ERROR"
    );
  }

  const newClub = {
    id: `club-${Date.now()}`,
    name,
    address,
    established: established || new Date().getFullYear(),
    status: "Active",
    memberCount: 0,
    staffCount: 0,
    monthlyRevenue: 0,
    operatingCosts: 0,
    profitMargin: 0,
    features: features || [],
    admin: adminName,
    adminEmail,
    adminPhone: adminPhone || "",
    type,
    amenities: amenities || [],
    coordinates: { lat: 0, lng: 0 }, // Would be geocoded in real app
    subscription: {
      plan: subscriptionPlan || "Standard",
      monthlyFee: subscriptionPlan === "Premium" ? 2500 : 1800,
      features: subscriptionPlan === "Premium" 
        ? ["Advanced Analytics", "AI Insights", "Priority Support"]
        : ["Core Analytics", "Standard Support"],
      billingCycle: "monthly",
      nextBilling: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
    integrations: {
      jonas: { connected: false, lastSync: null },
      foretees: { connected: false, lastSync: null },
      powerbi: { connected: false, lastSync: null },
      pacesetter: { connected: false, lastSync: null },
    },
    performance: {
      memberSatisfaction: 0,
      retentionRate: 0,
      engagementScore: 0,
      revenueGrowth: 0,
      operationalEfficiency: 0,
    },
    lastUpdated: new Date().toISOString(),
  };

  const response: ApiResponse<typeof newClub> = {
    data: newClub,
    status: "success",
    message: "Club created successfully",
    timestamp: new Date().toISOString(),
  };

  res.status(201).json(response);
}));

// Update club
router.put("/:id", asyncHandler(async (req: Request, res: Response) => {
  const clubId = req.params.id;
  const updates = req.body;

  const club = demoClubs.find(c => c.id === clubId);
  if (!club) {
    throw new AppError(
      "Club not found",
      404,
      "CLUB_NOT_FOUND"
    );
  }

  // In a real app, you would update the database here
  const updatedClub = {
    ...club,
    ...updates,
    lastUpdated: new Date().toISOString(),
  };

  const response: ApiResponse<typeof updatedClub> = {
    data: updatedClub,
    status: "success",
    message: "Club updated successfully",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Update club status
router.patch("/:id/status", asyncHandler(async (req: Request, res: Response) => {
  const clubId = req.params.id;
  const { status } = req.body;

  const validStatuses = ["Active", "Inactive", "Suspended", "Pending"];
  if (!validStatuses.includes(status)) {
    throw new AppError(
      "Invalid status",
      400,
      "INVALID_STATUS"
    );
  }

  const club = demoClubs.find(c => c.id === clubId);
  if (!club) {
    throw new AppError(
      "Club not found",
      404,
      "CLUB_NOT_FOUND"
    );
  }

  const updatedClub = {
    ...club,
    status,
    lastUpdated: new Date().toISOString(),
  };

  const response: ApiResponse<typeof updatedClub> = {
    data: updatedClub,
    status: "success",
    message: "Club status updated successfully",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get club analytics
router.get("/:id/analytics", asyncHandler(async (req: Request, res: Response) => {
  const clubId = req.params.id;
  const club = demoClubs.find(c => c.id === clubId);

  if (!club) {
    throw new AppError(
      "Club not found",
      404,
      "CLUB_NOT_FOUND"
    );
  }

  const analytics = {
    overview: {
      memberCount: club.memberCount,
      staffCount: club.staffCount,
      monthlyRevenue: club.monthlyRevenue,
      profitMargin: club.profitMargin,
    },
    performance: club.performance,
    trends: {
      memberGrowth: [
        { month: "Oct", members: club.memberCount - 89 },
        { month: "Nov", members: club.memberCount - 54 },
        { month: "Dec", members: club.memberCount - 23 },
        { month: "Jan", members: club.memberCount },
      ],
      revenueGrowth: [
        { month: "Oct", revenue: club.monthlyRevenue * 0.87 },
        { month: "Nov", revenue: club.monthlyRevenue * 0.92 },
        { month: "Dec", revenue: club.monthlyRevenue * 0.96 },
        { month: "Jan", revenue: club.monthlyRevenue },
      ],
    },
    integrations: club.integrations,
    recommendations: [
      "Consider upgrading to Premium plan for advanced analytics",
      "Enable PowerBI integration for better reporting",
      "Schedule staff training on member engagement",
    ],
  };

  const response: ApiResponse<typeof analytics> = {
    data: analytics,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get platform statistics
router.get("/stats/platform", asyncHandler(async (req: Request, res: Response) => {
  const stats = {
    totalClubs: demoClubs.length,
    activeClubs: demoClubs.filter(c => c.status === "Active").length,
    totalMembers: demoClubs.reduce((sum, c) => sum + c.memberCount, 0),
    totalRevenue: demoClubs.reduce((sum, c) => sum + c.monthlyRevenue, 0),
    averageMembers: Math.round(demoClubs.reduce((sum, c) => sum + c.memberCount, 0) / demoClubs.length),
    subscriptionBreakdown: {
      Premium: demoClubs.filter(c => c.subscription.plan === "Premium").length,
      Standard: demoClubs.filter(c => c.subscription.plan === "Standard").length,
    },
    integrationStats: {
      jonas: demoClubs.filter(c => c.integrations.jonas.connected).length,
      foretees: demoClubs.filter(c => c.integrations.foretees.connected).length,
      powerbi: demoClubs.filter(c => c.integrations.powerbi.connected).length,
      pacesetter: demoClubs.filter(c => c.integrations.pacesetter.connected).length,
    },
    performance: {
      averageSatisfaction: Math.round(
        (demoClubs.reduce((sum, c) => sum + c.performance.memberSatisfaction, 0) / demoClubs.length) * 10
      ) / 10,
      averageRetention: Math.round(
        (demoClubs.reduce((sum, c) => sum + c.performance.retentionRate, 0) / demoClubs.length) * 10
      ) / 10,
      averageEngagement: Math.round(
        (demoClubs.reduce((sum, c) => sum + c.performance.engagementScore, 0) / demoClubs.length) * 10
      ) / 10,
    },
  };

  const response: ApiResponse<typeof stats> = {
    data: stats,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

export { router as clubRoutes };
