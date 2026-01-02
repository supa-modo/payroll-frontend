import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FiSave, FiX } from "react-icons/fi";
import Input from "../common/Input";
import Button from "../common/Button";
import type { CreateEmployeeInput } from "../../types/employee";

const employeeSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  middleName: z.string().optional(),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  departmentId: z.string().optional(),
  jobTitle: z.string().min(2, "Job title is required"),
  employmentType: z.enum(["permanent", "contract", "casual", "intern"] as [
    string,
    ...string[]
  ]),
  hireDate: z.string().min(1, "Hire date is required"),
  basicSalary: z.number().min(0, "Salary must be positive"),
});

interface EmployeeFormProps {
  initialData?: Partial<CreateEmployeeInput>;
  onSubmit: (data: CreateEmployeeInput) => Promise<void>;
  isLoading?: boolean;
  onCancel: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({
  initialData,
  onSubmit,
  isLoading = false,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateEmployeeInput>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      firstName: initialData?.firstName || "",
      lastName: initialData?.lastName || "",
      email: initialData?.email || "",
      phone: initialData?.phone || "",
      jobTitle: initialData?.jobTitle || "",
      employmentType: initialData?.employmentType || "permanent",
      hireDate: initialData?.hireDate || new Date().toISOString().split("T")[0],
      basicSalary: initialData?.basicSalary || 0,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="First Name"
            placeholder="John"
            error={errors.firstName}
            {...register("firstName")}
          />
          <Input
            label="Last Name"
            placeholder="Doe"
            error={errors.lastName}
            {...register("lastName")}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="john.doe@company.com"
            error={errors.email}
            {...register("email")}
          />
          <Input
            label="Phone Number"
            placeholder="+254 7..."
            error={errors.phone}
            {...register("phone")}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">
          Employment Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Job Title"
            placeholder="e.g. Senior Developer"
            error={errors.jobTitle}
            {...register("jobTitle")}
          />

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Employment Type
            </label>
            <select
              className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
              {...register("employmentType")}
            >
              <option value="permanent">Permanent</option>
              <option value="contract">Contract</option>
              <option value="casual">Casual</option>
              <option value="intern">Intern</option>
            </select>
            {errors.employmentType && (
              <p className="mt-1 text-sm text-red-600">
                {errors.employmentType.message}
              </p>
            )}
          </div>

          <Input
            label="Hire Date"
            type="date"
            error={errors.hireDate}
            {...register("hireDate")}
          />

          <Input
            label="Basic Salary (KES)"
            type="number"
            {...register("basicSalary", { valueAsNumber: true })}
            error={errors.basicSalary}
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          leftIcon={<FiX />}
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading} leftIcon={<FiSave />}>
          Save Employee
        </Button>
      </div>
    </form>
  );
};

export default EmployeeForm;
