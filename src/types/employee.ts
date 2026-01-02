export type EmployeeStatus =
  | "active"
  | "probation"
  | "suspended"
  | "terminated"
  | "resigned";
export type EmploymentType = "permanent" | "contract" | "casual" | "intern";

export interface Employee {
  id: string;
  tenantId: string;
  userId?: string;
  departmentId?: string;
  departmentName?: string; // For display

  // Personal Info
  employeeNumber: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  email: string; // Work email
  personalEmail?: string;
  phone: string;
  photoUrl?: string;
  dateOfBirth?: string;
  gender?: string;
  nationalId?: string;
  kraPin?: string;
  nssfNumber?: string;
  nhifNumber?: string;

  // Employment Details
  jobTitle: string;
  employmentType: EmploymentType;
  status: EmployeeStatus;
  hireDate: string;
  contractEndDate?: string;

  // Salary (Basic info for list view)
  basicSalary?: number;
  currency?: string;
}

export interface CreateEmployeeInput {
  firstName: string;
  lastName: string;
  middleName?: string;
  email: string;
  phone: string;
  departmentId?: string;
  jobTitle: string;
  employmentType: EmploymentType;
  hireDate: string;
  basicSalary: number;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  managerId?: string;
  employeeCount?: number;
}
