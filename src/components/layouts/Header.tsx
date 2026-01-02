import React, { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import { FiChevronRight, FiRefreshCw, FiMenu } from "react-icons/fi";
import {
  TbLayoutSidebarLeftCollapse,
  TbLayoutSidebarRightCollapse,
  TbHomeDot,
} from "react-icons/tb";
import { PiUserCircleDuotone, PiBellDuotone } from "react-icons/pi";
import { useAuthStore } from "../../stores/authStore";

export interface ActionButton {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
}

interface HeaderProps {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
  actionButtons?: ActionButton[];
  showRefresh?: boolean;
  onRefresh?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  sidebarCollapsed,
  actionButtons = [],
  showRefresh = false,
  onRefresh,
}) => {
  const location = useLocation();
  const { user } = useAuthStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleToggleSidebar = () => {
    if (onToggleSidebar) {
      onToggleSidebar();
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const toggleButton = (event.target as Element)?.closest(
        'button[aria-controls="mobile-dropdown"]'
      );
      if (toggleButton) {
        return;
      }
      if (
        isDropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Generate breadcrumbs from current path
  const generateBreadcrumbs = (): Array<{
    name: string;
    path: string;
    isLast: boolean;
  }> => {
    const pathSegments = location.pathname.split("/").filter(Boolean);
    const breadcrumbs: Array<{
      name: string;
      path: string;
      isLast: boolean;
    }> = [];

    let currentPath = "";
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments.length - 1;

      // Format segment name for display
      let displayName = segment.charAt(0).toUpperCase() + segment.slice(1);
      displayName = displayName.replace(/-/g, " ");

      // Handle dynamic IDs
      if (/^[a-f0-9-]{36}$/.test(segment) || /^\d+$/.test(segment)) {
        const prevSegment = pathSegments[index - 1];
        if (prevSegment === "employees") displayName = "Employee Details";
        else if (prevSegment === "payroll") displayName = "Payroll Details";
        else if (prevSegment === "expenses") displayName = "Expense Details";
        else displayName = "Details";
      }

      breadcrumbs.push({
        name: displayName,
        path: currentPath,
        isLast,
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Render action button
  const renderActionButton = (action: ActionButton, index: number) => {
    const baseClasses =
      "px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm";

    let variantClasses = "";
    switch (action.variant) {
      case "secondary":
        variantClasses =
          "border border-gray-300 text-gray-700 bg-white hover:bg-gray-50";
        break;
      case "outline":
        variantClasses =
          "border border-gray-300 text-gray-700 bg-white hover:bg-gray-50";
        break;
      case "primary":
      default:
        variantClasses =
          "bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 shadow-md";
        break;
    }

    return (
      <button
        key={index}
        onClick={action.onClick}
        disabled={action.disabled}
        className={`${baseClasses} ${variantClasses}`}
      >
        {action.icon && <span className="shrink-0">{action.icon}</span>}
        <span>{action.label}</span>
      </button>
    );
  };

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="flex items-center justify-between px-3 lg:px-6 py-3">
        {/* Left side - Toggle button and breadcrumbs */}
        <div className="flex items-center gap-2">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mr-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
          </div>

          {/* Sidebar toggle button - Mobile */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleToggleSidebar();
            }}
            className="relative z-50 rounded-lg text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors duration-200 lg:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={
              sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
            }
          >
            {sidebarCollapsed ? (
              <TbLayoutSidebarRightCollapse size={28} />
            ) : (
              <TbLayoutSidebarLeftCollapse size={28} />
            )}
          </button>

          {/* Breadcrumbs - Desktop */}
          <nav className="hidden md:flex items-center space-x-2 text-sm">
            <Link
              to="/dashboard"
              className="flex items-center text-slate-500 hover:text-slate-700 transition-colors duration-200"
            >
              <TbHomeDot size={22} />
            </Link>
            {breadcrumbs.map((breadcrumb, index) => (
              <div key={index} className="flex items-center space-x-2">
                <FiChevronRight size={14} className="text-slate-400" />
                {breadcrumb.isLast ? (
                  <span className="text-slate-800 font-semibold">
                    {breadcrumb.name}
                  </span>
                ) : (
                  <Link
                    to={breadcrumb.path}
                    className="font-medium text-slate-500 hover:text-slate-700 transition-colors duration-200"
                  >
                    {breadcrumb.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Refresh button - Desktop */}
          {showRefresh && onRefresh && (
            <button
              onClick={onRefresh}
              className="hidden lg:flex p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors duration-200"
              title="Refresh"
            >
              <FiRefreshCw className="w-5 h-5" />
            </button>
          )}

          {/* Action buttons - Desktop */}
          {actionButtons.length > 0 && (
            <div className="hidden lg:flex items-center gap-2">
              {actionButtons.map((action, index) =>
                renderActionButton(action, index)
              )}
            </div>
          )}

          {/* Notifications */}
          <button className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors duration-200 relative">
            <PiBellDuotone size={22} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User info - Desktop */}
          {user && (
            <div className="hidden lg:flex items-center gap-3 pl-3 border-l border-slate-200">
              <div className="flex flex-col items-end text-right">
                <span className="text-sm font-semibold text-slate-800 leading-tight">
                  {user.firstName} {user.lastName}
                </span>
                <span className="text-xs text-slate-500">
                  {user.tenantName}
                </span>
              </div>
              <PiUserCircleDuotone size={36} className="text-slate-500" />
            </div>
          )}

          {/* Mobile dropdown menu */}
          <div className="relative lg:hidden">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors duration-200"
              title="Menu"
              aria-controls="mobile-dropdown"
              aria-expanded={isDropdownOpen}
            >
              <FiMenu size={22} />
            </button>

            {/* Dropdown */}
            {isDropdownOpen && (
              <div
                ref={dropdownRef}
                id="mobile-dropdown"
                className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-200 z-50 py-2"
              >
                {/* User info */}
                {user && (
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-sm font-semibold text-slate-800">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                )}

                {/* Refresh */}
                {showRefresh && onRefresh && (
                  <button
                    onClick={() => {
                      onRefresh();
                      setIsDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2 flex items-center gap-3 text-left text-slate-700 hover:bg-slate-50 transition-colors duration-200"
                  >
                    <FiRefreshCw className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-medium">Refresh</span>
                  </button>
                )}

                {/* Action buttons */}
                {actionButtons.length > 0 && (
                  <div className="flex flex-col">
                    {actionButtons.map((action, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          action.onClick();
                          setIsDropdownOpen(false);
                        }}
                        disabled={action.disabled}
                        className="w-full px-4 py-2 flex items-center gap-3 text-left text-slate-700 hover:bg-slate-50 transition-colors duration-200 disabled:opacity-50"
                      >
                        {action.icon && (
                          <span className="shrink-0">{action.icon}</span>
                        )}
                        <span className="text-sm font-medium">
                          {action.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
