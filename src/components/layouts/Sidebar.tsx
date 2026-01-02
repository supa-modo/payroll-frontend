import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LuLogOut } from "react-icons/lu";
import {
  TbLayoutSidebarRightCollapse,
  TbLayoutSidebarLeftCollapse,
  TbReportAnalytics,
  TbSettings,
} from "react-icons/tb";
import { MdSpaceDashboard, MdOutlinePayments, MdPayment } from "react-icons/md";
import {
  PiUsersDuotone,
  PiUsersThreeDuotone,
  PiReceiptDuotone,
  PiBuildingOfficeDuotone,
} from "react-icons/pi";
import { HiOutlineCurrencyDollar } from "react-icons/hi";
import { useAuthStore } from "../../stores/authStore";

// Navigation items configuration for Payroll system
const getNavItems = (userRole: string) => {
  const baseItems = [
    {
      category: null,
      items: [
        {
          name: "Dashboard",
          icon: MdSpaceDashboard,
          path: "/dashboard",
          end: true,
          roles: ["admin", "hr_officer", "department_manager", "employee"],
        },
      ],
    },
  ];

  // Admin/HR specific items
  const adminItems = [
    {
      category: "Staff Management",
      items: [
        {
          name: "Employees",
          icon: PiUsersThreeDuotone,
          path: "/employees",
          roles: ["admin", "hr_officer"],
        },
        {
          name: "Departments",
          icon: PiBuildingOfficeDuotone,
          path: "/departments",
          roles: ["admin", "hr_officer"],
        },
      ],
    },
    {
      category: "Payroll",
      items: [
        {
          name: "Payroll Periods",
          icon: MdPayment,
          path: "/payroll",
          roles: ["admin", "hr_officer"],
        },
        {
          name: "Salary Components",
          icon: HiOutlineCurrencyDollar,
          path: "/salary-components",
          roles: ["admin", "hr_officer"],
        },
      ],
    },
    {
      category: "Expenses",
      items: [
        {
          name: "All Expenses",
          icon: PiReceiptDuotone,
          path: "/expenses",
          roles: ["admin", "department_manager"],
        },
      ],
    },
    {
      category: "",
      items: [
        {
          name: "Reports",
          icon: TbReportAnalytics,
          path: "/reports",
          roles: ["admin", "hr_officer"],
        },
      ],
    },
  ];

  // Employee-specific items
  const employeeItems = [
    {
      category: "My Account",
      items: [
        {
          name: "My Payslips",
          icon: MdOutlinePayments,
          path: "/my-payslips",
          roles: ["employee", "admin", "hr_officer", "department_manager"],
        },
        {
          name: "My Expenses",
          icon: PiReceiptDuotone,
          path: "/my-expenses",
          roles: ["employee", "admin", "hr_officer", "department_manager"],
        },
      ],
    },
  ];

  // Common items for all roles
  const commonItems = [
    {
      category: null,
      items: [
        {
          name: "Settings",
          icon: TbSettings,
          path: "/settings",
          roles: ["admin"],
        },
      ],
    },
  ];

  // Filter items based on user role
  const filterItemsByRole = (items: any[]) => {
    return items
      .map((category: any) => ({
        ...category,
        items:
          category.items?.filter((item: any) =>
            item.roles?.includes(userRole)
          ) || [],
      }))
      .filter((category: any) => !category.items || category.items.length > 0);
  };

  // Combine all items based on role
  let allItems: any[] = [...baseItems];

  if (userRole === "admin" || userRole === "hr_officer") {
    allItems = [...allItems, ...adminItems, ...employeeItems, ...commonItems];
  } else if (userRole === "department_manager") {
    allItems = [...allItems, ...employeeItems, ...commonItems];
  } else {
    allItems = [...allItems, ...employeeItems];
  }

  return filterItemsByRole(allItems);
};

interface SidebarProps {
  collapsed?: boolean;
  onToggleSidebar?: () => void;
  isMobile?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  collapsed = false,
  onToggleSidebar,
  isMobile = false,
}) => {
  const { clearAuth, user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  // Default to admin role for demo purposes
  const navItems = getNavItems(user?.roles?.[0] || "admin");

  return (
    <aside
      className={`flex flex-col bg-slate-100 border-r border-slate-300/50 font-inter transition-all duration-300 ease-in-out ${
        isMobile ? "shadow-2xl" : "shadow-2xl"
      } ${isMobile ? "w-[280px]" : collapsed ? "w-20" : "w-[280px]"} ${
        isMobile
          ? `fixed left-0 top-0 h-full z-50 ${
              collapsed
                ? "-translate-x-full opacity-0 pointer-events-none"
                : "translate-x-0 opacity-100 pointer-events-auto"
            }`
          : "relative"
      }`}
    >
      {/* Sidebar content */}
      <div className="flex-1 overflow-y-auto pt-2.5 pb-3 scrollbar-hidden">
        {/* Logo/Title */}
        <div className="transition-all duration-500 ease-in-out">
          {isMobile || !collapsed ? (
            <div className="flex items-center justify-between px-6 mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">P</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-slate-800">
                    PayrollPro
                  </span>
                  <span className="text-xs text-slate-500">
                    Management System
                  </span>
                </div>
              </div>
              {/* Sidebar toggle button */}
              {onToggleSidebar && (
                <button
                  onClick={onToggleSidebar}
                  className="rounded-lg text-slate-600 hover:bg-slate-200 transition-colors duration-200 p-1"
                  title={isMobile ? "Close sidebar" : "Collapse sidebar"}
                  aria-label="Toggle Sidebar"
                >
                  <TbLayoutSidebarLeftCollapse size={32} />
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center mb-3 space-y-2">
              {/* Collapsed logo */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              {/* Sidebar toggle button */}
              {onToggleSidebar && (
                <button
                  onClick={onToggleSidebar}
                  className="rounded-lg text-slate-600 hover:bg-slate-200 transition-colors duration-200 p-1"
                  title="Expand sidebar"
                  aria-label="Toggle Sidebar"
                >
                  <TbLayoutSidebarRightCollapse size={32} />
                </button>
              )}
            </div>
          )}
          <hr className="border-slate-300 mx-6 mt-3" />
        </div>

        {/* Navigation */}
        <nav className="transition-all duration-500 ease-in-out pt-3">
          {navItems.map((category, index) => (
            <div key={index} className="px-3">
              {/* Category label */}
              {(isMobile || !collapsed) && category.category && (
                <div className="text-[0.65rem] uppercase tracking-wider text-slate-500 font-semibold px-4 py-1 mt-2 transition-opacity duration-300">
                  {category.category}
                </div>
              )}
              {/* Category items */}
              <div className="space-y-1">
                {category.items.map((item: any) => {
                  const isCollapsedView = !isMobile && collapsed;
                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      end={item.end}
                      className={({ isActive }) =>
                        `group relative flex items-center ${
                          isCollapsedView
                            ? "px-3 py-2.5 justify-center"
                            : "px-4 py-2.5"
                        } rounded-lg transition-all duration-200 gap-3
                        ${
                          isActive
                            ? "bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold shadow-md"
                            : "text-slate-700 hover:bg-slate-200"
                        }`
                      }
                      title={isCollapsedView ? item.name : undefined}
                    >
                      <item.icon
                        className={`shrink-0 transition-all duration-200 ${
                          isCollapsedView
                            ? "h-[1.5rem] w-[1.5rem]"
                            : "h-[1.35rem] w-[1.35rem]"
                        }`}
                      />
                      {!isCollapsedView && (
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium transition-opacity duration-300">
                            {item.name}
                          </span>
                        </div>
                      )}
                    </NavLink>
                  );
                })}
              </div>
              {/* Category separator */}
              {index < navItems.length - 1 && (
                <div
                  className={`${
                    !isMobile && collapsed ? "mx-3" : "mx-4"
                  } my-3 border-t border-slate-300/50 transition-all duration-300`}
                />
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom section with logout */}
      <div>
        <div className="border-t border-slate-300/50 px-3 py-3 transition-all duration-300 ease-in-out">
          {/* User info - only show when expanded */}
          {(isMobile || !collapsed) && user && (
            <div className="px-4 py-2 mb-2">
              <p className="text-sm font-semibold text-slate-800 truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
          )}
          {/* Logout button */}
          <div className="rounded-lg bg-red-600/90 hover:cursor-pointer backdrop-blur-sm p-0.5 border border-red-700">
            <button
              onClick={handleLogout}
              className={`flex w-full justify-center items-center rounded-[0.4rem] ${
                isMobile || !collapsed
                  ? "px-4 space-x-3"
                  : "px-0 justify-center"
              } py-2.5 text-left text-sm font-medium text-white hover:cursor-pointer hover:bg-red-700 transition-colors duration-300`}
            >
              <LuLogOut className="w-5 h-5" />
              {(isMobile || !collapsed) && (
                <span className="transition-opacity duration-300">Logout</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
