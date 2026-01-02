import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import PageHeader from "../../components/common/PageHeader";
import EmployeeForm from "../../components/employees/EmployeeForm";
import { useEmployeeStore } from "../../stores/employeeStore";
import type { CreateEmployeeInput, Employee } from "../../types/employee";

const EditEmployeePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getEmployee, updateEmployee, isLoading, fetchEmployees, employees } =
    useEmployeeStore();
  const [employee, setEmployee] = useState<Employee | undefined>(undefined);

  useEffect(() => {
    // Ensure employees are loaded
    if (employees.length === 0) {
      fetchEmployees();
    }
  }, [fetchEmployees, employees.length]);

  useEffect(() => {
    if (id) {
      const foundEmployee = getEmployee(id);
      if (foundEmployee) {
        setEmployee(foundEmployee);
      } else if (employees.length > 0) {
        // If employees are loaded but id not found
        toast.error("Employee not found");
        navigate("/employees");
      }
    }
  }, [id, getEmployee, employees, navigate]);

  const handleSubmit = async (data: CreateEmployeeInput) => {
    if (!id) return;
    try {
      await updateEmployee(id, data);
      toast.success("Employee updated successfully");
      navigate("/employees");
    } catch (error) {
      toast.error("Failed to update employee");
    }
  };

  const handleCancel = () => {
    navigate("/employees");
  };

  if (!employee) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Map Employee to CreateEmployeeInput for initial data
  // Note: CreateEmployeeInput matches most Employee fields but we might need to handle specific transforms if types diverge
  const initialData: Partial<CreateEmployeeInput> = {
    firstName: employee.firstName,
    lastName: employee.lastName,
    email: employee.email,
    phone: employee.phone,
    jobTitle: employee.jobTitle,
    employmentType: employee.employmentType,
    hireDate:
      typeof employee.hireDate === "string"
        ? employee.hireDate
        : new Date(employee.hireDate).toISOString().split("T")[0],
    basicSalary: employee.basicSalary,
    departmentId: employee.departmentId,
  };

  return (
    <>
      <PageHeader
        title="Edit Employee"
        description={`Editing details for ${employee.firstName} ${employee.lastName}`}
        showBackButton
        backPath="/employees"
      />

      <div className="max-w-3xl mx-auto">
        <EmployeeForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>
    </>
  );
};

export default EditEmployeePage;
