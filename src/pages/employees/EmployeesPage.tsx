import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiPlus, FiDownload, FiFilter } from "react-icons/fi";
import PageHeader from "../../components/common/PageHeader";
import Button from "../../components/common/Button";
import EmployeeList from "../../components/employees/EmployeeList";
import { useEmployeeStore } from "../../stores/employeeStore";

const EmployeesPage = () => {
  const { employees, isLoading, fetchEmployees, deleteEmployee } =
    useEmployeeStore();

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await deleteEmployee(id);
    }
  };

  return (
    <>
      <PageHeader
        title="Employees"
        description="Manage your team members and their roles."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<FiDownload />}>
              Export
            </Button>
            <Link to="/employees/new">
              <Button leftIcon={<FiPlus />}>Add Employee</Button>
            </Link>
          </div>
        }
      />

      {/* Filters (Placeholder) */}
      <div className="mb-6 flex gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search employees..."
            className="w-full pl-4 pr-10 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          <div className="absolute right-3 top-2.5 text-slate-400">
            <FiFilter />
          </div>
        </div>
      </div>

      <EmployeeList
        employees={employees}
        isLoading={isLoading}
        onDelete={handleDelete}
      />
    </>
  );
};

export default EmployeesPage;
