// ==========================================
// AUTHENTICATION & USER TYPES
// ==========================================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  profile?: UserProfile;
  permissions: Permission[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  phone?: string;
  dateOfBirth?: string;
  address: Address;
  occupation?: string;
  profileImage?: string;
  preferences: UserPreferences;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface UserPreferences {
  communicationMethod: "email" | "phone" | "text" | "mail" | "all";
  interests: string[];
  dietaryRestrictions?: string;
  notifications: NotificationSettings;
}

export interface NotificationSettings {
  events: boolean;
  feedback: boolean;
  marketing: boolean;
  system: boolean;
}

export enum UserRole {
  ADMIN = "admin",
  STAFF = "staff",
  MEMBER = "member",
  GUEST = "guest",
}

export interface Permission {
  id: string;
  name: string;
  resource: string;
  action: string;
}

// ==========================================
// MEMBER MANAGEMENT TYPES
// ==========================================

export interface Member {
  id: string;
  userId: string;
  membershipNumber: string;
  membershipType: MembershipType;
  status: MembershipStatus;
  joinDate: string;
  renewalDate: string;
  familyMembers: FamilyMember[];
  engagement: MemberEngagement;
  preferences: MemberPreferences;
  metadata: Record<string, unknown>;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  dateOfBirth?: string;
  isActive: boolean;
}

export interface MemberEngagement {
  score: number;
  lastActivity: string;
  totalVisits: number;
  avgVisitsPerMonth: number;
  favoriteActivities: string[];
  riskLevel: "low" | "medium" | "high";
}

export interface MemberPreferences {
  interests: Interest[];
  additionalInterests: string[];
  communicationPreferences: CommunicationPreferences;
}

export interface Interest {
  id: string;
  name: string;
  category: string;
  selected: boolean;
}

export interface CommunicationPreferences {
  method: "email" | "phone" | "text" | "mail" | "all";
  frequency: "daily" | "weekly" | "monthly";
  topics: string[];
}

export enum MembershipType {
  INDIVIDUAL = "individual",
  FAMILY = "family",
  CORPORATE = "corporate",
  LIFETIME = "lifetime",
}

export enum MembershipStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  SUSPENDED = "suspended",
  PENDING = "pending",
}

// ==========================================
// FEEDBACK & ENGAGEMENT TYPES
// ==========================================

export interface Feedback {
  id: string;
  memberId: string;
  memberName: string;
  type: FeedbackType;
  category: FeedbackCategory;
  rating: number;
  comment: string;
  sentiment: SentimentScore;
  tags: string[];
  status: FeedbackStatus;
  response?: FeedbackResponse;
  createdAt: string;
  updatedAt: string;
}

export interface FeedbackResponse {
  id: string;
  staffId: string;
  staffName: string;
  message: string;
  respondedAt: string;
}

export interface SentimentScore {
  overall: number; // -1 to 1
  confidence: number; // 0 to 1
  emotions: Record<string, number>;
  keywords: string[];
}

export enum FeedbackType {
  SURVEY = "survey",
  COMPLAINT = "complaint",
  COMPLIMENT = "compliment",
  SUGGESTION = "suggestion",
  REVIEW = "review",
}

export enum FeedbackCategory {
  DINING = "dining",
  EVENTS = "events",
  FACILITIES = "facilities",
  STAFF = "staff",
  GOLF = "golf",
  FITNESS = "fitness",
  SPA = "spa",
  OTHER = "other",
}

export enum FeedbackStatus {
  NEW = "new",
  REVIEWED = "reviewed",
  IN_PROGRESS = "in_progress",
  RESOLVED = "resolved",
  CLOSED = "closed",
}

// ==========================================
// ANALYTICS & REPORTING TYPES
// ==========================================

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
}

export interface MemberSegment {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  criteria: SegmentCriteria;
  color: string;
}

export interface SegmentCriteria {
  ageRange?: [number, number];
  membershipTypes?: MembershipType[];
  engagementScore?: [number, number];
  interests?: string[];
  spendingRange?: [number, number];
  lastActivityDays?: number;
}

export interface EngagementTrend {
  period: string;
  score: number;
  memberCount: number;
  activities: ActivityMetric[];
}

export interface ActivityMetric {
  activity: string;
  count: number;
  percentage: number;
}

// ==========================================
// EVENTS & RECOMMENDATIONS TYPES
// ==========================================

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  startDate: string;
  endDate: string;
  capacity: number;
  registered: number;
  price: number;
  location: string;
  organizer: string;
  tags: string[];
  targetSegments: string[];
  status: EventStatus;
}

export interface EventRecommendation {
  id: string;
  eventType: string;
  title: string;
  description: string;
  targetSegment: string;
  recommendedDate: string;
  estimatedAttendance: number;
  confidence: number;
  reasoning: string[];
}

export enum EventStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}

// ==========================================
// CMS & CONTENT TYPES
// ==========================================

export interface CMSContent {
  id: string;
  type: ContentType;
  title: string;
  slug: string;
  content: string;
  metadata: ContentMetadata;
  status: ContentStatus;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContentMetadata {
  author: string;
  tags: string[];
  category: string;
  featured: boolean;
  seo: SEOMetadata;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  image?: string;
}

export enum ContentType {
  PAGE = "page",
  ARTICLE = "article",
  EVENT = "event",
  ANNOUNCEMENT = "announcement",
  POLICY = "policy",
}

export enum ContentStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

// ==========================================
// AI/ML TYPES
// ==========================================

export interface MLPrediction {
  id: string;
  model: string;
  input: Record<string, unknown>;
  prediction: Record<string, unknown>;
  confidence: number;
  createdAt: string;
}

export interface MemberRiskAssessment {
  memberId: string;
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
  factors: RiskFactor[];
  recommendations: string[];
  lastAssessed: string;
}

export interface RiskFactor {
  factor: string;
  impact: number;
  description: string;
}

export interface PersonalizationData {
  memberId: string;
  recommendations: Recommendation[];
  interests: string[];
  preferences: Record<string, unknown>;
  lastUpdated: string;
}

export interface Recommendation {
  type: "event" | "service" | "content";
  item: string;
  score: number;
  reasoning: string;
}

// ==========================================
// API RESPONSE TYPES
// ==========================================

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: "success" | "error";
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
  status: "success" | "error";
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, unknown>;
  timestamp: string;
}
