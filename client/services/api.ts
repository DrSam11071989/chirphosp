// API Configuration for Microservices Architecture
export const API_CONFIG = {
  // Core Services
  AUTH_SERVICE:
    import.meta.env.VITE_AUTH_SERVICE_URL || "http://localhost:3001",
  USER_SERVICE:
    import.meta.env.VITE_USER_SERVICE_URL || "http://localhost:3002",
  MEMBER_SERVICE:
    import.meta.env.VITE_MEMBER_SERVICE_URL || "http://localhost:3003",
  FEEDBACK_SERVICE:
    import.meta.env.VITE_FEEDBACK_SERVICE_URL || "http://localhost:3004",
  ANALYTICS_SERVICE:
    import.meta.env.VITE_ANALYTICS_SERVICE_URL || "http://localhost:3005",

  // CMS & Content
  STRAPI_URL: import.meta.env.VITE_STRAPI_URL || "http://localhost:1337",

  // AI/ML Services
  ML_SERVICE: import.meta.env.VITE_ML_SERVICE_URL || "http://localhost:8000",

  // Default headers
  DEFAULT_HEADERS: {
    "Content-Type": "application/json",
  },
};

// Base API Client
class ApiClient {
  private baseURL: string;
  private headers: Record<string, string>;

  constructor(baseURL: string, headers: Record<string, string> = {}) {
    this.baseURL = baseURL;
    this.headers = { ...API_CONFIG.DEFAULT_HEADERS, ...headers };
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: this.headers,
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API Request failed: ${url}`, error);
      throw error;
    }
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "GET" });
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE" });
  }
}

// Service Clients
export const authApi = new ApiClient(API_CONFIG.AUTH_SERVICE);
export const userApi = new ApiClient(API_CONFIG.USER_SERVICE);
export const memberApi = new ApiClient(API_CONFIG.MEMBER_SERVICE);
export const feedbackApi = new ApiClient(API_CONFIG.FEEDBACK_SERVICE);
export const analyticsApi = new ApiClient(API_CONFIG.ANALYTICS_SERVICE);
export const mlApi = new ApiClient(API_CONFIG.ML_SERVICE);
export const strapiApi = new ApiClient(API_CONFIG.STRAPI_URL);
