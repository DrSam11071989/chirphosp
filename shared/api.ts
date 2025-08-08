/**
 * Shared API types between client and server
 * Ensures type safety across the full stack
 */

// Base API Response Types
export interface ApiResponse<T = unknown> {
  data?: T;
  status: "success" | "error";
  message?: string;
  timestamp: string;
  error?: ApiError;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  status: "success" | "error";
  message?: string;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, unknown>;
  timestamp: string;
}

// Authentication Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    avatar: string;
    title: string;
    club?: string;
    tier?: string;
  };
  token: string;
  expiresIn: string;
}

export interface TokenValidationRequest {
  token: string;
}

// Demo API Response
export interface DemoResponse {
  message: string;
  version: string;
  endpoints: Record<string, string>;
  authentication: {
    note: string;
    demoTokens: Record<string, string>;
  };
}

// Health Check Types
export interface HealthStatus {
  status: "healthy" | "degraded" | "unhealthy";
  timestamp: string;
  uptime: number;
  version: string;
  environment: string;
}

// Club Types
export interface Club {
  id: string;
  name: string;
  address: string;
  established: number;
  status: "Active" | "Inactive" | "Suspended" | "Pending";
  memberCount: number;
  staffCount: number;
  monthlyRevenue: number;
  operatingCosts: number;
  profitMargin: number;
  features: string[];
  admin: string;
  adminEmail: string;
  adminPhone: string;
  type: string;
  amenities: string[];
  coordinates: { lat: number; lng: number };
  subscription: {
    plan: string;
    monthlyFee: number;
    features: string[];
    billingCycle: string;
    nextBilling: string;
  };
  integrations: Record<string, { connected: boolean; lastSync: string | null }>;
  performance: {
    memberSatisfaction: number;
    retentionRate: number;
    engagementScore: number;
    revenueGrowth: number;
    operationalEfficiency: number;
  };
  lastUpdated: string;
}

// Member Types
export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipType: string;
  joinDate: string;
  status: "Active" | "Inactive" | "Suspended";
  tier: string;
  avatar: string;
  lastActivity: string;
  clubId: string;
  profile: {
    address: string;
    emergencyContact: {
      name: string;
      phone: string;
      relationship: string;
    };
    interests: string[];
    preferences: {
      communicationMethod: string;
      notifications: Record<string, boolean>;
    };
  };
  engagement: {
    score: number;
    totalVisits: number;
    avgVisitsPerMonth: number;
    favoriteActivities: string[];
    riskLevel: "low" | "medium" | "high";
    lastVisit: string;
  };
}

// Event Types
export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  startDate: string;
  endDate: string;
  capacity: number;
  registered: number;
  waitlist: number;
  price: number;
  location: string;
  organizer: string;
  tags: string[];
  targetSegments: string[];
  status: "draft" | "published" | "cancelled" | "completed";
  registrationDeadline: string;
  images: string[];
  requirements: string[];
  schedule: Array<{ time: string; activity: string }>;
}

// Feedback Types
export interface Feedback {
  id: string;
  memberId: string;
  memberName: string;
  type: "compliment" | "suggestion" | "complaint" | "review";
  category: "dining" | "golf" | "spa" | "events" | "facilities" | "staff";
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  sentiment: {
    overall: number;
    confidence: number;
    emotions: Record<string, number>;
    keywords: string[];
  };
  tags: string[];
  status: "new" | "reviewed" | "in_progress" | "resolved" | "closed";
  response?: {
    id: string;
    staffId: string;
    staffName: string;
    message: string;
    respondedAt: string;
  };
  createdAt: string;
  updatedAt: string;
}

// Analytics Types
export interface DashboardMetrics {
  totalMembers: number;
  activeMembers: number;
  newMembersThisMonth: number;
  memberGrowthRate: number;
  upcomingEvents: number;
  totalRevenue: number;
  revenueGrowth: number;
  avgSatisfactionScore: number;
  satisfactionTrend: number;
  totalFeedback: number;
  atRiskMembers: number;
  engagementRate: number;
  lastUpdated: string;
}

export interface ActivityItem {
  id: string;
  type: "member_joined" | "event_created" | "feedback_received" | "reservation_made";
  description: string;
  user: { name: string; avatar: string };
  timestamp: string;
  metadata: Record<string, unknown>;
}
