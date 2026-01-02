import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import PageHeader from "../../components/common/PageHeader";
import EmployeeForm from "../../components/employees/EmployeeForm";
import { useEmployeeStore } from "../../stores/employeeStore";
import type { CreateEmployeeInput } from "../../types/employee";

const CreateEmployeePage = () => {
  const navigate = useNavigate();
  const { addEmployee, isLoading } = useEmployeeStore();

  const handleSubmit = async (data: CreateEmployeeInput) => {
    try {
      await addEmployee(data);
      toast.success("Employee created successfully");
      navigate("/employees");
    } catch (error) {
      toast.error("Failed to create employee");
    }
  };

  const handleCancel = () => {
    navigate("/employees");
  };

  return (
    <>
      <PageHeader
        title="Add New Employee"
        description="Enter the details of the new employee."
        showBackButton
        backPath="/employees"
      />

      <div className="max-w-3xl mx-auto">
        <EmployeeForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>
    </>
  );
};

export default CreateEmployeePage;
