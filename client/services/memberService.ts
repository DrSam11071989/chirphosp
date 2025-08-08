import { memberApi } from "./api";
import {
  Member,
  MemberEngagement,
  MemberSegment,
  ApiResponse,
  PaginatedResponse,
  MemberRiskAssessment,
} from "../../shared/types";

export class MemberService {
  // Get all members with pagination and filtering
  static async getMembers(
    params: {
      page?: number;
      limit?: number;
      search?: string;
      status?: string;
      membershipType?: string;
      sortBy?: string;
      sortOrder?: "asc" | "desc";
    } = {},
  ): Promise<PaginatedResponse<Member>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return memberApi.get<PaginatedResponse<Member>>(`/members?${queryParams}`);
  }

  // Get member by ID
  static async getMemberById(id: string): Promise<ApiResponse<Member>> {
    return memberApi.get<ApiResponse<Member>>(`/members/${id}`);
  }

  // Create new member
  static async createMember(
    memberData: Partial<Member>,
  ): Promise<ApiResponse<Member>> {
    return memberApi.post<ApiResponse<Member>>("/members", memberData);
  }

  // Update member
  static async updateMember(
    id: string,
    memberData: Partial<Member>,
  ): Promise<ApiResponse<Member>> {
    return memberApi.put<ApiResponse<Member>>(`/members/${id}`, memberData);
  }

  // Delete member
  static async deleteMember(id: string): Promise<ApiResponse<void>> {
    return memberApi.delete<ApiResponse<void>>(`/members/${id}`);
  }

  // Get member engagement data
  static async getMemberEngagement(
    id: string,
  ): Promise<ApiResponse<MemberEngagement>> {
    return memberApi.get<ApiResponse<MemberEngagement>>(
      `/members/${id}/engagement`,
    );
  }

  // Get member segments
  static async getMemberSegments(): Promise<ApiResponse<MemberSegment[]>> {
    return memberApi.get<ApiResponse<MemberSegment[]>>("/members/segments");
  }

  // Get members by segment
  static async getMembersBySegment(
    segmentId: string,
  ): Promise<PaginatedResponse<Member>> {
    return memberApi.get<PaginatedResponse<Member>>(
      `/members/segments/${segmentId}/members`,
    );
  }

  // Get at-risk members
  static async getAtRiskMembers(): Promise<
    ApiResponse<MemberRiskAssessment[]>
  > {
    return memberApi.get<ApiResponse<MemberRiskAssessment[]>>(
      "/members/at-risk",
    );
  }

  // Update member preferences
  static async updateMemberPreferences(
    id: string,
    preferences: Member["preferences"],
  ): Promise<ApiResponse<Member>> {
    return memberApi.put<ApiResponse<Member>>(
      `/members/${id}/preferences`,
      preferences,
    );
  }

  // Add family member
  static async addFamilyMember(
    memberId: string,
    familyMember: Omit<Member["familyMembers"][0], "id">,
  ): Promise<ApiResponse<Member>> {
    return memberApi.post<ApiResponse<Member>>(
      `/members/${memberId}/family-members`,
      familyMember,
    );
  }

  // Remove family member
  static async removeFamilyMember(
    memberId: string,
    familyMemberId: string,
  ): Promise<ApiResponse<Member>> {
    return memberApi.delete<ApiResponse<Member>>(
      `/members/${memberId}/family-members/${familyMemberId}`,
    );
  }

  // Search members
  static async searchMembers(query: string): Promise<ApiResponse<Member[]>> {
    return memberApi.get<ApiResponse<Member[]>>(
      `/members/search?q=${encodeURIComponent(query)}`,
    );
  }

  // Get member activity history
  static async getMemberActivity(
    id: string,
    params: { limit?: number; offset?: number } = {},
  ): Promise<PaginatedResponse<any>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return memberApi.get<PaginatedResponse<any>>(
      `/members/${id}/activity?${queryParams}`,
    );
  }

  // Update member status
  static async updateMemberStatus(
    id: string,
    status: Member["status"],
  ): Promise<ApiResponse<Member>> {
    return memberApi.put<ApiResponse<Member>>(`/members/${id}/status`, {
      status,
    });
  }

  // Bulk operations
  static async bulkUpdateMembers(
    memberIds: string[],
    updates: Partial<Member>,
  ): Promise<ApiResponse<Member[]>> {
    return memberApi.put<ApiResponse<Member[]>>("/members/bulk", {
      memberIds,
      updates,
    });
  }

  // Export members data
  static async exportMembers(
    format: "csv" | "xlsx" | "json" = "csv",
  ): Promise<Blob> {
    const response = await fetch(
      `${memberApi["baseURL"]}/members/export?format=${format}`,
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
}
