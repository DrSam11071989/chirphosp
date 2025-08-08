import { analyticsApi } from "./api";
import {
  DashboardMetrics,
  MemberSegment,
  EngagementTrend,
  EventRecommendation,
  ApiResponse,
} from "../../shared/types";

export class AnalyticsService {
  // Get dashboard metrics
  static async getDashboardMetrics(
    params: {
      dateFrom?: string;
      dateTo?: string;
    } = {},
  ): Promise<ApiResponse<DashboardMetrics>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<DashboardMetrics>>(
      `/dashboard/metrics?${queryParams}`,
    );
  }

  // Get member engagement trends
  static async getEngagementTrends(params: {
    period: "week" | "month" | "quarter" | "year";
    dateFrom?: string;
    dateTo?: string;
  }): Promise<ApiResponse<EngagementTrend[]>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<EngagementTrend[]>>(
      `/analytics/engagement/trends?${queryParams}`,
    );
  }

  // Get member segments with analytics
  static async getMemberSegmentAnalytics(): Promise<
    ApiResponse<MemberSegment[]>
  > {
    return analyticsApi.get<ApiResponse<MemberSegment[]>>(
      "/analytics/segments",
    );
  }

  // Get revenue analytics
  static async getRevenueAnalytics(params: {
    period: "day" | "week" | "month" | "quarter" | "year";
    dateFrom?: string;
    dateTo?: string;
    groupBy?: string;
  }): Promise<
    ApiResponse<{
      total: number;
      growth: number;
      trend: Array<{
        period: string;
        revenue: number;
        membershipRevenue: number;
        eventRevenue: number;
        serviceRevenue: number;
      }>;
      breakdown: Record<string, number>;
    }>
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<any>>(
      `/analytics/revenue?${queryParams}`,
    );
  }

  // Get member activity analytics
  static async getMemberActivityAnalytics(
    params: {
      dateFrom?: string;
      dateTo?: string;
      segmentId?: string;
    } = {},
  ): Promise<
    ApiResponse<{
      totalActivities: number;
      uniqueMembers: number;
      averageActivitiesPerMember: number;
      topActivities: Array<{
        activity: string;
        count: number;
        uniqueMembers: number;
      }>;
      activityTrend: Array<{
        date: string;
        activities: number;
        members: number;
      }>;
    }>
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<any>>(
      `/analytics/activity?${queryParams}`,
    );
  }

  // Get event analytics
  static async getEventAnalytics(
    params: {
      dateFrom?: string;
      dateTo?: string;
      eventType?: string;
    } = {},
  ): Promise<
    ApiResponse<{
      totalEvents: number;
      totalAttendees: number;
      averageAttendance: number;
      popularEventTypes: Array<{
        type: string;
        count: number;
        totalAttendees: number;
      }>;
      attendanceTrend: Array<{
        date: string;
        events: number;
        attendees: number;
      }>;
    }>
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<any>>(
      `/analytics/events?${queryParams}`,
    );
  }

  // Get AI-powered event recommendations
  static async getEventRecommendations(
    params: {
      segmentId?: string;
      limit?: number;
    } = {},
  ): Promise<ApiResponse<EventRecommendation[]>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<EventRecommendation[]>>(
      `/analytics/recommendations/events?${queryParams}`,
    );
  }

  // Get member retention analytics
  static async getRetentionAnalytics(params: {
    cohortPeriod: "month" | "quarter" | "year";
    dateFrom?: string;
    dateTo?: string;
  }): Promise<
    ApiResponse<{
      overallRetentionRate: number;
      cohortAnalysis: Array<{
        cohort: string;
        size: number;
        retentionRates: Record<string, number>;
      }>;
      churnRate: number;
      churnReasons: Record<string, number>;
    }>
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<any>>(
      `/analytics/retention?${queryParams}`,
    );
  }

  // Get usage analytics by facility/service
  static async getFacilityUsageAnalytics(
    params: {
      facility?: string;
      dateFrom?: string;
      dateTo?: string;
    } = {},
  ): Promise<
    ApiResponse<{
      facilities: Array<{
        name: string;
        totalUsage: number;
        uniqueUsers: number;
        peakHours: Array<{
          hour: number;
          usage: number;
        }>;
        utilizationRate: number;
      }>;
      overall: {
        totalFacilityUsage: number;
        averageUtilization: number;
        mostPopularFacility: string;
      };
    }>
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<any>>(
      `/analytics/facilities?${queryParams}`,
    );
  }

  // Get predictive analytics
  static async getPredictiveAnalytics(
    type: "churn" | "revenue" | "engagement",
  ): Promise<
    ApiResponse<{
      predictions: Array<{
        period: string;
        predicted: number;
        confidence: number;
        factors: string[];
      }>;
      accuracy: number;
      lastUpdated: string;
    }>
  > {
    return analyticsApi.get<ApiResponse<any>>(`/analytics/predictions/${type}`);
  }

  // Get custom analytics report
  static async getCustomReport(params: {
    metrics: string[];
    dimensions: string[];
    filters?: Record<string, any>;
    dateFrom?: string;
    dateTo?: string;
  }): Promise<
    ApiResponse<{
      data: Array<Record<string, any>>;
      totals: Record<string, number>;
      metadata: {
        generatedAt: string;
        rowCount: number;
        queryTime: number;
      };
    }>
  > {
    return analyticsApi.post<ApiResponse<any>>(
      "/analytics/custom-report",
      params,
    );
  }

  // Get real-time analytics
  static async getRealTimeAnalytics(): Promise<
    ApiResponse<{
      currentActiveMembers: number;
      todayActivities: number;
      liveFacilityUsage: Array<{
        facility: string;
        currentOccupancy: number;
        capacity: number;
        utilizationRate: number;
      }>;
      recentSignups: number;
      ongoingEvents: number;
    }>
  > {
    return analyticsApi.get<ApiResponse<any>>("/analytics/real-time");
  }

  // Export analytics report
  static async exportAnalyticsReport(
    reportType: string,
    format: "csv" | "xlsx" | "pdf" = "csv",
    params: Record<string, any> = {},
  ): Promise<Blob> {
    const queryParams = new URLSearchParams();
    queryParams.append("format", format);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    const response = await fetch(
      `${analyticsApi["baseURL"]}/analytics/export/${reportType}?${queryParams}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },
      },
    );

    if (!response.ok) {
      throw new Error("Export failed");
    }

    return response.blob();
  }

  // Schedule recurring report
  static async scheduleReport(params: {
    reportType: string;
    frequency: "daily" | "weekly" | "monthly";
    recipients: string[];
    format: "csv" | "xlsx" | "pdf";
    filters?: Record<string, any>;
  }): Promise<ApiResponse<{ scheduleId: string }>> {
    return analyticsApi.post<ApiResponse<any>>(
      "/analytics/schedule-report",
      params,
    );
  }

  // Get member lifetime value analytics
  static async getMemberLTVAnalytics(
    params: {
      segmentId?: string;
      dateFrom?: string;
      dateTo?: string;
    } = {},
  ): Promise<
    ApiResponse<{
      averageLTV: number;
      ltvDistribution: Array<{
        range: string;
        count: number;
        percentage: number;
      }>;
      topValueMembers: Array<{
        memberId: string;
        memberName: string;
        ltv: number;
        joinDate: string;
      }>;
      ltvTrend: Array<{
        period: string;
        averageLTV: number;
      }>;
    }>
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return analyticsApi.get<ApiResponse<any>>(`/analytics/ltv?${queryParams}`);
  }
}
