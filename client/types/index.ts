/**
 * Core type definitions for the Club & Hospitality Intelligence Platform
 * Following strict TypeScript best practices and enterprise-grade type safety
 */

// ============================================================================
// USER & AUTHENTICATION TYPES
// ============================================================================

export type UserRole = "club-admin" | "club-member" | "chirp-admin";

export interface User {
  readonly id: string;
  readonly role: UserRole;
  readonly name: string;
  readonly email: string;
  readonly avatar: string;
  readonly title: string;
  readonly club?: string;
  readonly tier?: "Standard" | "Premium" | "Platinum Elite";
  readonly permissions: readonly string[];
  readonly preferences: UserPreferences;
  readonly profile: UserProfile;
  readonly dashboardData: DashboardData;
  readonly createdAt?: Date;
  readonly lastLoginAt?: Date;
}

export interface UserPreferences {
  readonly theme: "light" | "dark" | "system";
  readonly notifications: boolean;
  readonly language: string;
  readonly timezone?: string;
}

export interface UserProfile {
  readonly phone: string;
  readonly address: string;
  readonly interests: readonly string[];
  readonly familyMembers?: readonly FamilyMember[];
  readonly emergencyContact?: EmergencyContact;
}

export interface FamilyMember {
  readonly name: string;
  readonly relationship: string;
  readonly age?: number;
  readonly email?: string;
}

export interface EmergencyContact {
  readonly name: string;
  readonly phone: string;
  readonly relationship: string;
}

// ============================================================================
// PLATFORM & BUSINESS TYPES
// ============================================================================

export interface PlatformPhase {
  readonly phase: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly color: string;
  readonly bgColor: string;
  readonly status: "Live" | "In Development" | "Planned";
  readonly metrics: Record<string, string>;
}

export interface Integration {
  readonly name: string;
  readonly type: string;
  readonly status: "Live" | "Connected" | "Pending" | "Error";
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly description: string;
  readonly lastSyncAt?: Date;
}

export interface Testimonial {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly club: string;
  readonly rating: 1 | 2 | 3 | 4 | 5;
  readonly metric: string;
  readonly image?: string;
  readonly date?: Date;
}

export interface DemoPersona {
  readonly role: string;
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly avatar: string;
  readonly color: string;
  readonly destinations: string;
  readonly credentials?: {
    readonly email: string;
    readonly password: string;
  };
}

// ============================================================================
// DASHBOARD & ANALYTICS TYPES
// ============================================================================

export interface DashboardData {
  readonly metrics: DashboardMetrics;
  readonly recentActivity: readonly ActivityItem[];
  readonly charts?: ChartData[];
}

export interface DashboardMetrics {
  readonly totalMembers?: number;
  readonly activeMembers?: number;
  readonly monthlyRevenue?: number;
  readonly satisfactionScore?: number;
  readonly eventAttendance?: number;
  readonly retentionRate?: number;
}

export interface ActivityItem {
  readonly id: string;
  readonly type:
    | "member_joined"
    | "event_created"
    | "feedback_received"
    | "reservation_made";
  readonly description: string;
  readonly timestamp: Date;
  readonly user?: Pick<User, "name" | "avatar">;
  readonly metadata?: Record<string, unknown>;
}

export interface ChartData {
  readonly id: string;
  readonly title: string;
  readonly type: "line" | "bar" | "pie" | "area";
  readonly data: readonly DataPoint[];
  readonly config?: ChartConfig;
}

export interface DataPoint {
  readonly x: string | number | Date;
  readonly y: number;
  readonly label?: string;
  readonly color?: string;
}

export interface ChartConfig {
  readonly xAxisLabel?: string;
  readonly yAxisLabel?: string;
  readonly colors?: readonly string[];
  readonly showGrid?: boolean;
  readonly showLegend?: boolean;
}

// ============================================================================
// CLUB MANAGEMENT TYPES
// ============================================================================

export interface Club {
  readonly id: string;
  readonly name: string;
  readonly address: string;
  readonly established: number;
  readonly status: "Active" | "Inactive" | "Pending";
  readonly memberCount: number;
  readonly monthlyRevenue: number;
  readonly features: readonly string[];
  readonly admin: string;
  readonly adminEmail: string;
  readonly type:
    | "Country Club"
    | "Golf Club"
    | "Tennis Club"
    | "Yacht Club"
    | "City Club";
  readonly amenities?: readonly string[];
  readonly coordinates?: {
    readonly lat: number;
    readonly lng: number;
  };
}

export interface Member {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly membershipType: string;
  readonly joinDate: Date;
  readonly status: "Active" | "Inactive" | "Suspended";
  readonly tier: string;
  readonly avatar?: string;
  readonly lastActivity?: Date;
  readonly clubId: string;
}

// ============================================================================
// FEEDBACK & ENGAGEMENT TYPES
// ============================================================================

export interface Feedback {
  readonly id: string;
  readonly userId: string;
  readonly type: "event" | "service" | "facility" | "general";
  readonly rating: 1 | 2 | 3 | 4 | 5;
  readonly comment: string;
  readonly category: string;
  readonly submittedAt: Date;
  readonly status: "pending" | "reviewed" | "resolved";
  readonly sentiment?: "positive" | "neutral" | "negative";
  readonly tags?: readonly string[];
}

export interface Event {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly date: Date;
  readonly location: string;
  readonly capacity: number;
  readonly registeredCount: number;
  readonly status: "upcoming" | "ongoing" | "completed" | "cancelled";
  readonly category: string;
  readonly price?: number;
  readonly organizer: string;
  readonly tags?: readonly string[];
}

// ============================================================================
// API & RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T = unknown> {
  readonly success: boolean;
  readonly data?: T;
  readonly error?: ApiError;
  readonly message?: string;
  readonly timestamp: Date;
}

export interface ApiError {
  readonly code: string;
  readonly message: string;
  readonly details?: Record<string, unknown>;
  readonly stack?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  readonly pagination: {
    readonly page: number;
    readonly limit: number;
    readonly total: number;
    readonly pages: number;
  };
}

// ============================================================================
// FORM & VALIDATION TYPES
// ============================================================================

export interface FormErrors {
  readonly [key: string]: string | undefined;
}

export interface FormState<T = Record<string, unknown>> {
  readonly data: T;
  readonly errors: FormErrors;
  readonly isSubmitting: boolean;
  readonly isValid: boolean;
}

export interface SelectOption<T = string> {
  readonly value: T;
  readonly label: string;
  readonly disabled?: boolean;
  readonly description?: string;
}

// ============================================================================
// COMPONENT PROPS TYPES
// ============================================================================

export interface BaseComponentProps {
  readonly className?: string;
  readonly children?: React.ReactNode;
  readonly id?: string;
  readonly "data-testid"?: string;
}

export interface LayoutProps extends BaseComponentProps {
  readonly title?: string;
  readonly description?: string;
  readonly showSidebar?: boolean;
}

export interface CardProps extends BaseComponentProps {
  readonly title?: string;
  readonly description?: string;
  readonly icon?: React.ComponentType<{ className?: string }>;
  readonly actions?: React.ReactNode;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type WithTimestamps<T> = T & {
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

// ============================================================================
// CONSTANTS
// ============================================================================

export const USER_ROLES = ["club-admin", "club-member", "chirp-admin"] as const;

export const CLUB_TYPES = [
  "Country Club",
  "Golf Club",
  "Tennis Club",
  "Yacht Club",
  "City Club",
] as const;

export const MEMBERSHIP_TIERS = [
  "Standard",
  "Premium",
  "Platinum Elite",
] as const;

export const FEEDBACK_TYPES = [
  "event",
  "service",
  "facility",
  "general",
] as const;

export const EVENT_STATUSES = [
  "upcoming",
  "ongoing",
  "completed",
  "cancelled",
] as const;
