import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface DashboardLayoutProps {
  children?: React.ReactNode;
  headerActionButtons?: Array<{
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
    variant?: "primary" | "secondary" | "outline";
    disabled?: boolean;
  }>;
  showRefresh?: boolean;
  onRefresh?: () => void;
}

// Route to page title mapping
const routeTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/employees": "Employees",
  "/employees/new": "Add Employee",
  "/departments": "Departments",
  "/payroll": "Payroll Periods",
  "/salary-components": "Salary Components",
  "/expenses": "Expenses",
  "/my-payslips": "My Payslips",
  "/my-expenses": "My Expenses",
  "/reports": "Reports",
  "/settings": "Settings",
};

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  headerActionButtons,
  showRefresh,
  onRefresh,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  // Update page title based on current route
  useEffect(() => {
    let pageTitle = routeTitles[location.pathname];

    // Handle dynamic routes
    if (!pageTitle) {
      const pathSegments = location.pathname.split("/").filter(Boolean);
      if (pathSegments.length > 0) {
        const basePath = `/${pathSegments[0]}`;
        pageTitle = routeTitles[basePath];
      }
    }

    // Default title
    if (!pageTitle) {
      pageTitle = "PayrollPro";
    }

    document.title = `${pageTitle} - PayrollPro`;
  }, [location.pathname]);

  // Handle responsive behavior
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isMobile && !sidebarCollapsed) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobile, sidebarCollapsed]);

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleSidebar={handleToggleSidebar}
        isMobile={isMobile}
      />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header
          onToggleSidebar={handleToggleSidebar}
          sidebarCollapsed={sidebarCollapsed}
          actionButtons={headerActionButtons}
          showRefresh={showRefresh}
          onRefresh={onRefresh}
        />

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-slate-200/70">
          {/* Content wrapper with padding */}
          <div className="p-4 md:p-6">{children || <Outlet />}</div>
        </main>
      </div>

      {/* Mobile overlay for sidebar */}
      {isMobile && !sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarCollapsed(true)}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default DashboardLayout;
