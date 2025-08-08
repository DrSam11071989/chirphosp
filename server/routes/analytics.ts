/**
 * Analytics API routes for advanced data insights
 */

import { Router, Request, Response } from "express";
import { asyncHandler } from "../middleware/errorHandler";
import { authenticateUser, requireRole } from "../middleware/auth";
import type { ApiResponse } from "@shared/types";

const router = Router();

// Apply authentication to all analytics routes
router.use(authenticateUser);
router.use(requireRole("club-admin", "chirp-admin"));

// Get comprehensive analytics overview
router.get("/overview", asyncHandler(async (req: Request, res: Response) => {
  const analytics = {
    membershipAnalytics: {
      totalMembers: 2847,
      growthRate: 8.2,
      retentionRate: 97.2,
      atRiskMembers: 14,
      newMembersThisMonth: 23,
      membershipValue: {
        averageLifetimeValue: 45600,
        monthlyRecurringRevenue: 315250,
        churnRate: 2.8,
      },
    },
    engagementAnalytics: {
      averageEngagementScore: 87.4,
      visitFrequency: {
        daily: 23,
        weekly: 156,
        monthly: 234,
        occasional: 89,
      },
      popularActivities: [
        { activity: "Dining", usage: 78, trend: 5.2 },
        { activity: "Golf", usage: 65, trend: 2.1 },
        { activity: "Spa", usage: 34, trend: 8.7 },
        { activity: "Events", usage: 29, trend: 12.3 },
      ],
    },
    satisfactionAnalytics: {
      overallScore: 4.8,
      trend: 0.3,
      categoryBreakdown: {
        dining: 4.9,
        golf: 4.7,
        spa: 4.8,
        events: 4.6,
        staff: 4.9,
      },
      sentimentTrends: [
        { month: "Oct", positive: 82, neutral: 15, negative: 3 },
        { month: "Nov", positive: 85, neutral: 12, negative: 3 },
        { month: "Dec", positive: 87, neutral: 11, negative: 2 },
        { month: "Jan", positive: 89, neutral: 9, negative: 2 },
      ],
    },
    revenueAnalytics: {
      totalRevenue: 485000,
      growthRate: 12.5,
      revenueStreams: {
        memberships: 65,
        dining: 20,
        events: 10,
        spa: 5,
      },
      profitability: {
        grossMargin: 68.5,
        netMargin: 34.2,
        costPerMember: 145,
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

// Get member segmentation analysis
router.get("/segmentation", asyncHandler(async (req: Request, res: Response) => {
  const segmentation = {
    segments: [
      {
        id: "high-value",
        name: "High-Value Members",
        description: "Top 20% by spending and engagement",
        memberCount: 569,
        criteria: {
          engagementScore: [85, 100],
          spendingRange: [2000, 10000],
          membershipTypes: ["Platinum Elite", "Heritage Lifetime"],
        },
        characteristics: {
          averageSpend: 3240,
          visitFrequency: "Weekly",
          preferredActivities: ["Golf", "Fine Dining", "Networking"],
          satisfaction: 4.9,
        },
        color: "#059669",
      },
      {
        id: "regular-engaged",
        name: "Regular Engaged",
        description: "Consistent users with good engagement",
        memberCount: 1423,
        criteria: {
          engagementScore: [70, 84],
          spendingRange: [800, 2000],
          membershipTypes: ["Executive Gold", "Standard"],
        },
        characteristics: {
          averageSpend: 1340,
          visitFrequency: "Bi-weekly",
          preferredActivities: ["Dining", "Spa", "Tennis"],
          satisfaction: 4.7,
        },
        color: "#3B82F6",
      },
      {
        id: "occasional-users",
        name: "Occasional Users",
        description: "Members with moderate engagement",
        memberCount: 712,
        criteria: {
          engagementScore: [50, 69],
          spendingRange: [300, 800],
          membershipTypes: ["Standard"],
        },
        characteristics: {
          averageSpend: 580,
          visitFrequency: "Monthly",
          preferredActivities: ["Events", "Dining"],
          satisfaction: 4.5,
        },
        color: "#F59E0B",
      },
      {
        id: "at-risk",
        name: "At-Risk Members",
        description: "Low engagement, potential churn",
        memberCount: 143,
        criteria: {
          engagementScore: [0, 49],
          lastActivity: "90+ days",
        },
        characteristics: {
          averageSpend: 120,
          visitFrequency: "Rarely",
          preferredActivities: ["None identified"],
          satisfaction: 3.8,
        },
        color: "#EF4444",
      },
    ],
    insights: [
      "High-value members drive 62% of total revenue",
      "At-risk segment decreased by 18% after engagement campaign",
      "Regular engaged segment shows highest growth potential",
    ],
  };

  const response: ApiResponse<typeof segmentation> = {
    data: segmentation,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get predictive analytics
router.get("/predictions", asyncHandler(async (req: Request, res: Response) => {
  const predictions = {
    membershipPredictions: {
      nextMonthGrowth: {
        predicted: 18,
        confidence: 87,
        factors: ["Seasonal trends", "Marketing campaign", "Referral program"],
      },
      churnRisk: [
        {
          memberId: "member-456",
          memberName: "John Smith",
          riskScore: 0.78,
          factors: ["Low engagement", "Missed payments", "No recent visits"],
          recommendations: ["Personal outreach", "Special offer", "Activity suggestions"],
        },
        {
          memberId: "member-789",
          memberName: "Sarah Johnson", 
          riskScore: 0.65,
          factors: ["Declining visits", "Negative feedback"],
          recommendations: ["Follow-up call", "Service recovery"],
        },
      ],
    },
    revenuePredictions: {
      nextQuarter: {
        predicted: 1450000,
        confidence: 92,
        breakdown: {
          memberships: 942500,
          dining: 290000,
          events: 145000,
          spa: 72500,
        },
      },
      yearEnd: {
        predicted: 5820000,
        confidence: 85,
        growthRate: 14.2,
      },
    },
    eventRecommendations: [
      {
        eventType: "Wine Tasting",
        recommendedDate: "2024-03-15",
        targetSegment: "High-Value Members",
        estimatedAttendance: 48,
        confidence: 89,
        reasoning: ["High interest in wine events", "Peak attendance period", "Premium experience"],
      },
      {
        eventType: "Golf Tournament",
        recommendedDate: "2024-04-20",
        targetSegment: "All Members",
        estimatedAttendance: 144,
        confidence: 94,
        reasoning: ["Annual tradition", "Spring weather", "Charity component"],
      },
    ],
  };

  const response: ApiResponse<typeof predictions> = {
    data: predictions,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get operational analytics
router.get("/operations", asyncHandler(async (req: Request, res: Response) => {
  const operations = {
    facilityUtilization: {
      golfCourse: {
        utilization: 78,
        peakHours: ["08:00-10:00", "16:00-18:00"],
        averageRoundTime: 4.2,
        maintenanceSchedule: "Mondays, pre-dawn",
      },
      diningRoom: {
        utilization: 65,
        peakHours: ["12:00-14:00", "19:00-21:00"],
        averageTableTurnover: 1.8,
        capacityOptimization: "Add 2 more tables for peak hours",
      },
      spa: {
        utilization: 82,
        peakHours: ["10:00-12:00", "14:00-16:00"],
        averageSessionLength: 90,
        recommendation: "Extend weekend hours",
      },
      tennisCourst: {
        utilization: 45,
        peakHours: ["17:00-19:00"],
        averageSessionLength: 120,
        recommendation: "Promote morning leagues",
      },
    },
    staffingAnalytics: {
      efficiency: 87,
      memberToStaffRatio: 12.4,
      scheduleOptimization: [
        "Increase spa staff on weekends",
        "Add evening concierge service",
        "Cross-train restaurant staff",
      ],
      performanceMetrics: {
        customerSatisfaction: 4.9,
        responseTime: "2.3 minutes",
        resolutionRate: 96,
      },
    },
    costAnalysis: {
      operatingCosts: {
        staff: 45,
        maintenance: 20,
        utilities: 15,
        supplies: 12,
        marketing: 8,
      },
      costPerMember: 145,
      efficiencyGains: [
        "Energy management system: -8% utilities",
        "Inventory optimization: -5% supplies",
        "Predictive maintenance: -12% maintenance",
      ],
    },
  };

  const response: ApiResponse<typeof operations> = {
    data: operations,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get competitive analysis
router.get("/competitive", asyncHandler(async (req: Request, res: Response) => {
  const competitive = {
    marketPosition: {
      ranking: 1,
      totalClubs: 12,
      marketShare: 23.4,
      strengths: [
        "Premium dining experience",
        "Championship golf course",
        "Member satisfaction scores",
        "Technology integration",
      ],
      opportunities: [
        "Expand spa services",
        "Add fitness programs",
        "Enhance mobile app",
        "Corporate partnerships",
      ],
    },
    benchmarks: {
      memberSatisfaction: {
        ourScore: 4.8,
        industryAverage: 4.2,
        topPerformer: 4.9,
        ranking: 2,
      },
      memberRetention: {
        ourRate: 97.2,
        industryAverage: 89.5,
        topPerformer: 98.1,
        ranking: 2,
      },
      revenuePerMember: {
        ourRevenue: 170,
        industryAverage: 142,
        topPerformer: 185,
        ranking: 2,
      },
    },
    trends: [
      "Increased demand for wellness programs",
      "Technology-enabled personalization",
      "Sustainability initiatives",
      "Multi-generational programming",
    ],
  };

  const response: ApiResponse<typeof competitive> = {
    data: competitive,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

export { router as analyticsRoutes };
