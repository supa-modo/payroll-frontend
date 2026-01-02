import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import DashboardLayout from "./components/layouts/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardPage from "./pages/dashboard/DashboardPage";
import "./index.css";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import EmployeesPage from "./pages/employees/EmployeesPage";
import CreateEmployeePage from "./pages/employees/CreateEmployeePage";
import EditEmployeePage from "./pages/employees/EditEmployeePage";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const DepartmentsPage = () => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h1 className="text-2xl font-bold text-slate-800">Departments</h1>
    <p className="text-slate-500 mt-2">
      Department management page - coming soon...
    </p>
  </div>
);

const PayrollPage = () => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h1 className="text-2xl font-bold text-slate-800">Payroll Periods</h1>
    <p className="text-slate-500 mt-2">
      Payroll management page - coming soon...
    </p>
  </div>
);

const SalaryComponentsPage = () => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h1 className="text-2xl font-bold text-slate-800">Salary Components</h1>
    <p className="text-slate-500 mt-2">
      Salary components management page - coming soon...
    </p>
  </div>
);

const ExpensesPage = () => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h1 className="text-2xl font-bold text-slate-800">All Expenses</h1>
    <p className="text-slate-500 mt-2">
      Expense management page - coming soon...
    </p>
  </div>
);

const MyPayslipsPage = () => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h1 className="text-2xl font-bold text-slate-800">My Payslips</h1>
    <p className="text-slate-500 mt-2">View your payslips - coming soon...</p>
  </div>
);

const MyExpensesPage = () => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h1 className="text-2xl font-bold text-slate-800">My Expenses</h1>
    <p className="text-slate-500 mt-2">
      Submit and track your expenses - coming soon...
    </p>
  </div>
);

const ReportsPage = () => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h1 className="text-2xl font-bold text-slate-800">Reports</h1>
    <p className="text-slate-500 mt-2">
      Generate and view reports - coming soon...
    </p>
  </div>
);

const SettingsPage = () => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
    <p className="text-slate-500 mt-2">System settings - coming soon...</p>
  </div>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* Protected routes with Dashboard Layout */}
          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/employees/new" element={<CreateEmployeePage />} />
            <Route path="/employees/:id/edit" element={<EditEmployeePage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/payroll" element={<PayrollPage />} />
            <Route
              path="/salary-components"
              element={<SalaryComponentsPage />}
            />
            <Route path="/expenses" element={<ExpensesPage />} />
            <Route path="/my-payslips" element={<MyPayslipsPage />} />
            <Route path="/my-expenses" element={<MyExpensesPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          {/* Redirect root to dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          {/* 404 catch-all */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center bg-slate-100">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-slate-800">404</h1>
                  <p className="text-slate-500 mt-2">Page not found</p>
                </div>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>

      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#1e293b",
            color: "#fff",
          },
          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
    </QueryClientProvider>
  );
}

export default App;
