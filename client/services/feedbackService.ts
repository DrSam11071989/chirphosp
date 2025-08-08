import { feedbackApi } from "./api";
import {
  Feedback,
  SentimentScore,
  FeedbackType,
  FeedbackCategory,
  FeedbackStatus,
  ApiResponse,
  PaginatedResponse,
} from "../../shared/types";

export class FeedbackService {
  // Get all feedback with pagination and filtering
  static async getFeedback(
    params: {
      page?: number;
      limit?: number;
      memberId?: string;
      type?: FeedbackType;
      category?: FeedbackCategory;
      status?: FeedbackStatus;
      dateFrom?: string;
      dateTo?: string;
      rating?: number;
      sentiment?: "positive" | "negative" | "neutral";
      sortBy?: string;
      sortOrder?: "asc" | "desc";
    } = {},
  ): Promise<PaginatedResponse<Feedback>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return feedbackApi.get<PaginatedResponse<Feedback>>(
      `/feedback?${queryParams}`,
    );
  }

  // Get feedback by ID
  static async getFeedbackById(id: string): Promise<ApiResponse<Feedback>> {
    return feedbackApi.get<ApiResponse<Feedback>>(`/feedback/${id}`);
  }

  // Create new feedback
  static async createFeedback(
    feedbackData: Omit<
      Feedback,
      "id" | "createdAt" | "updatedAt" | "sentiment"
    >,
  ): Promise<ApiResponse<Feedback>> {
    return feedbackApi.post<ApiResponse<Feedback>>("/feedback", feedbackData);
  }

  // Update feedback
  static async updateFeedback(
    id: string,
    feedbackData: Partial<Feedback>,
  ): Promise<ApiResponse<Feedback>> {
    return feedbackApi.put<ApiResponse<Feedback>>(
      `/feedback/${id}`,
      feedbackData,
    );
  }

  // Delete feedback
  static async deleteFeedback(id: string): Promise<ApiResponse<void>> {
    return feedbackApi.delete<ApiResponse<void>>(`/feedback/${id}`);
  }

  // Add response to feedback
  static async addFeedbackResponse(
    feedbackId: string,
    response: string,
  ): Promise<ApiResponse<Feedback>> {
    return feedbackApi.post<ApiResponse<Feedback>>(
      `/feedback/${feedbackId}/response`,
      { message: response },
    );
  }

  // Update feedback status
  static async updateFeedbackStatus(
    id: string,
    status: FeedbackStatus,
  ): Promise<ApiResponse<Feedback>> {
    return feedbackApi.put<ApiResponse<Feedback>>(`/feedback/${id}/status`, {
      status,
    });
  }

  // Get feedback analytics
  static async getFeedbackAnalytics(
    params: {
      dateFrom?: string;
      dateTo?: string;
      groupBy?: "day" | "week" | "month";
    } = {},
  ): Promise<
    ApiResponse<{
      totalFeedback: number;
      averageRating: number;
      sentimentDistribution: Record<string, number>;
      categoryBreakdown: Record<string, number>;
      typeBreakdown: Record<string, number>;
      trendData: Array<{
        period: string;
        count: number;
        averageRating: number;
        sentiment: number;
      }>;
    }>
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return feedbackApi.get<ApiResponse<any>>(
      `/feedback/analytics?${queryParams}`,
    );
  }

  // Get sentiment analysis for text
  static async analyzeSentiment(
    text: string,
  ): Promise<ApiResponse<SentimentScore>> {
    return feedbackApi.post<ApiResponse<SentimentScore>>(
      "/feedback/sentiment",
      { text },
    );
  }

  // Get feedback by member
  static async getFeedbackByMember(
    memberId: string,
    params: { limit?: number; offset?: number } = {},
  ): Promise<PaginatedResponse<Feedback>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return feedbackApi.get<PaginatedResponse<Feedback>>(
      `/feedback/member/${memberId}?${queryParams}`,
    );
  }

  // Get recent feedback
  static async getRecentFeedback(
    limit: number = 10,
  ): Promise<ApiResponse<Feedback[]>> {
    return feedbackApi.get<ApiResponse<Feedback[]>>(
      `/feedback/recent?limit=${limit}`,
    );
  }

  // Get feedback requiring attention
  static async getFeedbackRequiringAttention(): Promise<
    ApiResponse<Feedback[]>
  > {
    return feedbackApi.get<ApiResponse<Feedback[]>>(
      "/feedback/attention-required",
    );
  }

  // Search feedback
  static async searchFeedback(query: string): Promise<ApiResponse<Feedback[]>> {
    return feedbackApi.get<ApiResponse<Feedback[]>>(
      `/feedback/search?q=${encodeURIComponent(query)}`,
    );
  }

  // Get feedback trends
  static async getFeedbackTrends(params: {
    period: "week" | "month" | "quarter" | "year";
    category?: FeedbackCategory;
  }): Promise<
    ApiResponse<
      Array<{
        period: string;
        totalFeedback: number;
        averageRating: number;
        sentimentScore: number;
      }>
    >
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return feedbackApi.get<ApiResponse<any>>(`/feedback/trends?${queryParams}`);
  }

  // Get satisfaction scores
  static async getSatisfactionScores(
    params: {
      dateFrom?: string;
      dateTo?: string;
      category?: FeedbackCategory;
    } = {},
  ): Promise<
    ApiResponse<{
      overall: number;
      byCategory: Record<string, number>;
      trend: Array<{
        period: string;
        score: number;
      }>;
    }>
  > {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return feedbackApi.get<ApiResponse<any>>(
      `/feedback/satisfaction?${queryParams}`,
    );
  }

  // Bulk operations
  static async bulkUpdateFeedback(
    feedbackIds: string[],
    updates: Partial<Feedback>,
  ): Promise<ApiResponse<Feedback[]>> {
    return feedbackApi.put<ApiResponse<Feedback[]>>("/feedback/bulk", {
      feedbackIds,
      updates,
    });
  }

  // Export feedback data
  static async exportFeedback(
    format: "csv" | "xlsx" | "json" = "csv",
    params: {
      dateFrom?: string;
      dateTo?: string;
      category?: FeedbackCategory;
      status?: FeedbackStatus;
    } = {},
  ): Promise<Blob> {
    const queryParams = new URLSearchParams();
    queryParams.append("format", format);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    const response = await fetch(
      `${feedbackApi["baseURL"]}/feedback/export?${queryParams}`,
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

  // Get feedback categories
  static async getFeedbackCategories(): Promise<
    ApiResponse<
      Array<{
        id: string;
        name: string;
        description: string;
        color: string;
      }>
    >
  > {
    return feedbackApi.get<ApiResponse<any>>("/feedback/categories");
  }

  // Auto-categorize feedback using AI
  static async autoCategorizeFeedback(text: string): Promise<
    ApiResponse<{
      category: FeedbackCategory;
      confidence: number;
      suggestions: string[];
    }>
  > {
    return feedbackApi.post<ApiResponse<any>>("/feedback/auto-categorize", {
      text,
    });
  }
}
