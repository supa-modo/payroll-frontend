import React from "react";
import PageHeader from "../../components/common/PageHeader";
import Card from "../../components/common/Card";
import {
  PiUsersThreeDuotone,
  PiReceiptDuotone,
  PiCurrencyDollarDuotone,
  PiClockCountdownDuotone,
} from "react-icons/pi";
import { FiTrendingUp, FiTrendingDown } from "react-icons/fi";

// Stat card component
interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: "blue" | "green" | "purple" | "orange";
}

const colorClasses = {
  blue: "from-blue-500 to-blue-600",
  green: "from-emerald-500 to-emerald-600",
  purple: "from-purple-500 to-purple-600",
  orange: "from-orange-500 to-orange-600",
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  color,
}) => {
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
            {subtitle && (
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            )}
            {trend && (
              <div
                className={`mt-2 flex items-center gap-1 text-sm ${
                  trend.isPositive ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {trend.isPositive ? (
                  <FiTrendingUp size={16} />
                ) : (
                  <FiTrendingDown size={16} />
                )}
                <span className="font-medium">{trend.value}%</span>
                <span className="text-slate-500">vs last month</span>
              </div>
            )}
          </div>
          <div
            className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[color]}`}
          >
            <div className="text-white">{icon}</div>
          </div>
        </div>
      </div>
    </Card>
  );
};

const DashboardPage: React.FC = () => {
  // Mock data for dashboard
  const stats = [
    {
      title: "Total Employees",
      value: 156,
      subtitle: "12 new this month",
      icon: <PiUsersThreeDuotone size={24} />,
      trend: { value: 8.2, isPositive: true },
      color: "blue" as const,
    },
    {
      title: "Monthly Payroll",
      value: "KES 4.2M",
      subtitle: "Next payment: Jan 25",
      icon: <PiCurrencyDollarDuotone size={24} />,
      trend: { value: 3.1, isPositive: true },
      color: "green" as const,
    },
    {
      title: "Pending Expenses",
      value: 24,
      subtitle: "KES 156,400 total",
      icon: <PiReceiptDuotone size={24} />,
      trend: { value: 12.5, isPositive: false },
      color: "orange" as const,
    },
    {
      title: "Pending Approvals",
      value: 8,
      subtitle: "3 urgent",
      icon: <PiClockCountdownDuotone size={24} />,
      color: "purple" as const,
    },
  ];

  const recentPayrolls = [
    {
      period: "December 2024",
      status: "Paid",
      amount: "KES 4,156,200",
      date: "Dec 25, 2024",
    },
    {
      period: "November 2024",
      status: "Paid",
      amount: "KES 4,089,450",
      date: "Nov 25, 2024",
    },
    {
      period: "October 2024",
      status: "Paid",
      amount: "KES 4,023,100",
      date: "Oct 25, 2024",
    },
  ];

  const pendingExpenses = [
    {
      employee: "John Doe",
      category: "Travel",
      amount: "KES 45,000",
      date: "Jan 2, 2025",
    },
    {
      employee: "Jane Smith",
      category: "Meals",
      amount: "KES 3,500",
      date: "Jan 1, 2025",
    },
    {
      employee: "Bob Wilson",
      category: "Office Supplies",
      amount: "KES 12,000",
      date: "Dec 30, 2024",
    },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your payroll and expenses."
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Payrolls */}
        <Card title="Recent Payrolls" subtitle="Last 3 payment periods">
          <div className="divide-y divide-slate-100">
            {recentPayrolls.map((payroll, index) => (
              <div
                key={index}
                className="py-3 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-slate-800">{payroll.period}</p>
                  <p className="text-sm text-slate-500">{payroll.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">
                    {payroll.amount}
                  </p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    {payroll.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Pending Expenses */}
        <Card title="Pending Expenses" subtitle="Awaiting approval">
          <div className="divide-y divide-slate-100">
            {pendingExpenses.map((expense, index) => (
              <div
                key={index}
                className="py-3 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-slate-800">
                    {expense.employee}
                  </p>
                  <p className="text-sm text-slate-500">
                    {expense.category} • {expense.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">
                    {expense.amount}
                  </p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    Pending
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
};

export default DashboardPage;
