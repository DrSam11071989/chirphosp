import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { User, ApiResponse } from "../../shared/types";
import { authApi } from "@/services/api";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  hasPermission: (resource: string, action: string) => boolean;
  hasRole: (role: string) => boolean;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: localStorage.getItem("auth_token"),
    refreshToken: localStorage.getItem("refresh_token"),
  });
  const [isLoading, setIsLoading] = useState(true);

  // Initialize authentication state
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("auth_token");
      if (token) {
        try {
          await validateToken();
        } catch (error) {
          console.error("Token validation failed:", error);
          await logout();
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  // Validate existing token
  const validateToken = async () => {
    try {
      const response = await authApi.get<ApiResponse<User>>("/auth/validate");
      setAuthState((prev) => ({
        ...prev,
        user: response.data,
      }));
    } catch (error) {
      throw new Error("Token validation failed");
    }
  };

  // Login function
  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const response = await authApi.post<
        ApiResponse<{
          user: User;
          token: string;
          refreshToken: string;
        }>
      >("/auth/login", credentials);

      const { user, token, refreshToken } = response.data;

      // Store tokens
      localStorage.setItem("auth_token", token);
      localStorage.setItem("refresh_token", refreshToken);

      setAuthState({
        user,
        token,
        refreshToken,
      });
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      // Call logout endpoint to invalidate server-side session
      await authApi.post("/auth/logout", {});
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Clear local storage regardless of API call success
      localStorage.removeItem("auth_token");
      localStorage.removeItem("refresh_token");

      setAuthState({
        user: null,
        token: null,
        refreshToken: null,
      });
    }
  };

  // Refresh token function
  const refreshTokenFunc = async () => {
    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) {
      throw new Error("No refresh token available");
    }

    try {
      const response = await authApi.post<
        ApiResponse<{
          token: string;
          refreshToken: string;
        }>
      >("/auth/refresh", { refreshToken });

      const { token, refreshToken: newRefreshToken } = response.data;

      localStorage.setItem("auth_token", token);
      localStorage.setItem("refresh_token", newRefreshToken);

      setAuthState((prev) => ({
        ...prev,
        token,
        refreshToken: newRefreshToken,
      }));
    } catch (error) {
      console.error("Token refresh failed:", error);
      await logout();
      throw error;
    }
  };

  // Check if user has specific permission
  const hasPermission = (resource: string, action: string): boolean => {
    if (!authState.user) return false;

    return authState.user.permissions.some(
      (permission) =>
        permission.resource === resource && permission.action === action,
    );
  };

  // Check if user has specific role
  const hasRole = (role: string): boolean => {
    return authState.user?.role === role;
  };

  const contextValue: AuthContextType = {
    user: authState.user,
    isAuthenticated: !!authState.user && !!authState.token,
    isLoading,
    login,
    logout,
    refreshToken: refreshTokenFunc,
    hasPermission,
    hasRole,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// HOC for protecting routes
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  requiredRole?: string,
  requiredPermissions?: { resource: string; action: string }[],
) {
  return function AuthenticatedComponent(props: P) {
    const { isAuthenticated, user, hasRole, hasPermission, isLoading } =
      useAuth();

    if (isLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      );
    }

    if (!isAuthenticated) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Authentication Required</h2>
            <p className="text-gray-600">Please log in to access this page.</p>
          </div>
        </div>
      );
    }

    // Check role requirement
    if (requiredRole && !hasRole(requiredRole)) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-gray-600">
              You don't have permission to access this page.
            </p>
          </div>
        </div>
      );
    }

    // Check permission requirements
    if (
      requiredPermissions &&
      requiredPermissions.some(
        (perm) => !hasPermission(perm.resource, perm.action),
      )
    ) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">
              Insufficient Permissions
            </h2>
            <p className="text-gray-600">
              You don't have the required permissions for this page.
            </p>
          </div>
        </div>
      );
    }

    return <Component {...props} />;
  };
}
