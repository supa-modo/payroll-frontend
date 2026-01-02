import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRoles?: string[];
  requiredPermissions?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRoles = [],
  requiredPermissions = [],
}) => {
  const { isAuthenticated, user, hasRole, hasPermission } = useAuthStore();

  // For development, auto-authenticate if no user
  // Remove this in production!
  if (!isAuthenticated && import.meta.env.DEV) {
    // Set a mock user for development
    const mockUser = {
      id: "1",
      email: "admin@payrollpro.com",
      firstName: "Admin",
      lastName: "User",
      roles: ["admin"],
      permissions: ["*"],
      tenantId: "1",
      tenantName: "Demo Company",
    };
    useAuthStore.getState().setAuth(mockUser, "dev-token", "dev-refresh-token");
    return <>{children}</>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role requirements
  if (requiredRoles.length > 0) {
    const hasRequiredRole = requiredRoles.some((role) => hasRole(role));
    if (!hasRequiredRole) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // Check permission requirements
  if (requiredPermissions.length > 0) {
    const hasRequiredPermission = requiredPermissions.some((perm) =>
      hasPermission(perm)
    );
    if (!hasRequiredPermission) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
