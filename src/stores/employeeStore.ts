import { create } from "zustand";
import type { Employee, CreateEmployeeInput } from "../types/employee";

// Mock data generator
const generateMockEmployees = (): Employee[] => {
  return [
    {
      id: "1",
      tenantId: "1",
      employeeNumber: "EMP001",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@company.com",
      phone: "+254 712 345 678",
      jobTitle: "Senior Developer",
      employmentType: "permanent",
      status: "active",
      departmentName: "Engineering",
      hireDate: "2023-01-15",
      basicSalary: 150000,
      kraPin: "A001234567Z",
    },
    {
      id: "2",
      tenantId: "1",
      employeeNumber: "EMP002",
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@company.com",
      phone: "+254 722 987 654",
      jobTitle: "HR Manager",
      employmentType: "permanent",
      status: "active",
      departmentName: "Human Resources",
      hireDate: "2022-11-01",
      basicSalary: 120000,
    },
    {
      id: "3",
      tenantId: "1",
      employeeNumber: "EMP003",
      firstName: "Michael",
      lastName: "Johnson",
      email: "michael.j@company.com",
      phone: "+254 733 111 222",
      jobTitle: "Sales Associate",
      employmentType: "contract",
      status: "probation",
      departmentName: "Sales",
      hireDate: "2024-01-10",
      basicSalary: 45000,
      contractEndDate: "2024-07-10",
    },
    {
      id: "4",
      tenantId: "1",
      employeeNumber: "EMP004",
      firstName: "Sarah",
      lastName: "Williams",
      email: "sarah.w@company.com",
      phone: "+254 744 333 444",
      jobTitle: "Marketing Intern",
      employmentType: "intern",
      status: "active",
      departmentName: "Marketing",
      hireDate: "2024-02-01",
      basicSalary: 25000,
      contractEndDate: "2024-05-01",
    },
    {
      id: "5",
      tenantId: "1",
      employeeNumber: "EMP005",
      firstName: "David",
      lastName: "Brown",
      email: "david.b@company.com",
      phone: "+254 755 666 777",
      jobTitle: "Accountant",
      employmentType: "permanent",
      status: "active",
      departmentName: "Finance",
      hireDate: "2023-05-20",
      basicSalary: 85000,
    },
  ];
};

interface EmployeeStore {
  employees: Employee[];
  isLoading: boolean;
  error: string | null;

  fetchEmployees: () => Promise<void>;
  addEmployee: (employee: CreateEmployeeInput) => Promise<void>;
  updateEmployee: (id: string, updates: Partial<Employee>) => Promise<void>;
  deleteEmployee: (id: string) => Promise<void>;
  getEmployee: (id: string) => Employee | undefined;
}

export const useEmployeeStore = create<EmployeeStore>((set, get) => ({
  employees: [],
  isLoading: false,
  error: null,

  fetchEmployees: async () => {
    set({ isLoading: true, error: null });
    try {
      // TODO: Replace with real API call
      // const response = await axios.get('/api/v1/employees');
      // set({ employees: response.data.data });

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Use mock data if empty
      if (get().employees.length === 0) {
        set({ employees: generateMockEmployees() });
      }

      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false, error: "Failed to fetch employees" });
    }
  },

  addEmployee: async (input) => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newEmployee: Employee = {
        id: Math.random().toString(36).substr(2, 9),
        tenantId: "1",
        employeeNumber: `EMP${Math.floor(Math.random() * 1000)
          .toString()
          .padStart(3, "0")}`,
        status: "active", // Default
        ...input,
        departmentName: "Unassigned", // Resolving department name would happen on backend
      };

      set((state) => ({
        employees: [newEmployee, ...state.employees],
        isLoading: false,
      }));
    } catch (error) {
      set({ isLoading: false, error: "Failed to add employee" });
      throw error;
    }
  },

  updateEmployee: async (id, updates) => {
    set({ isLoading: true });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      set((state) => ({
        employees: state.employees.map((emp) =>
          emp.id === id ? { ...emp, ...updates } : emp
        ),
        isLoading: false,
      }));
    } catch (error) {
      set({ isLoading: false, error: "Failed to update employee" });
      throw error;
    }
  },

  deleteEmployee: async (id) => {
    set({ isLoading: true });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      set((state) => ({
        employees: state.employees.filter((emp) => emp.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ isLoading: false, error: "Failed to delete employee" });
      throw error;
    }
  },

  getEmployee: (id) => {
    return get().employees.find((emp) => emp.id === id);
  },
}));
