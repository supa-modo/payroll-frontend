import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-hot-toast";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUser,
  FiBriefcase,
} from "react-icons/fi";
import { useAuthStore } from "../../stores/authStore";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import axios from "axios";

// Validation schema
const registerSchema = z
  .object({
    firstName: z.string().min(2, "First name is too short"),
    lastName: z.string().min(2, "Last name is too short"),
    tenantName: z.string().min(2, "Company name is too short"),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain one uppercase letter")
      .regex(/[0-9]/, "Must contain one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterPage = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      tenantName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      // Attempt real registration
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/register`,
          {
            firstName: data.firstName,
            lastName: data.lastName,
            tenantName: data.tenantName,
            email: data.email,
            password: data.password,
          }
        );
        const { user, tokens } = response.data.data;
        setAuth(user, tokens.accessToken, tokens.refreshToken);
        toast.success("Account created successfully!");
      } catch (error: any) {
        // Fallback for demo
        if (error.code === "ERR_NETWORK" || error.response?.status >= 500) {
          console.warn("Backend unavailable, using mock registration");
          await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate delay

          const mockUser = {
            id: "1",
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            roles: ["admin"],
            permissions: ["*"],
            tenantId: "1",
            tenantName: data.tenantName,
          };
          setAuth(mockUser, "mock-access-token", "mock-refresh-token");
          toast.success("Account created (Mock Mode)");
        } else {
          throw error;
        }
      }

      navigate("/dashboard");
    } catch (error: any) {
      const message =
        error.response?.data?.error?.message || "Registration failed";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl overflow-hidden my-8">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-center text-white">
          <h1 className="text-2xl font-bold">Get Started with PayrollPro</h1>
          <p className="text-primary-100 mt-2">
            Create your company account in seconds
          </p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="First Name"
                placeholder="John"
                leftIcon={<FiUser size={18} />}
                error={errors.firstName}
                {...register("firstName")}
              />
              <Input
                label="Last Name"
                placeholder="Doe"
                leftIcon={<FiUser size={18} />}
                error={errors.lastName}
                {...register("lastName")}
              />
            </div>

            <Input
              label="Company Name"
              placeholder="Acme Corp"
              leftIcon={<FiBriefcase size={18} />}
              error={errors.tenantName}
              {...register("tenantName")}
            />

            <Input
              label="Work Email"
              type="email"
              placeholder="name@company.com"
              leftIcon={<FiMail size={18} />}
              error={errors.email}
              {...register("email")}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                leftIcon={<FiLock size={18} />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-600 focus:outline-none"
                  >
                    {showPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>
                }
                error={errors.password}
                {...register("password")}
              />
              <Input
                label="Confirm Password"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm password"
                leftIcon={<FiLock size={18} />}
                error={errors.confirmPassword}
                {...register("confirmPassword")}
              />
            </div>

            <div className="pt-2">
              <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
                Create Account
              </Button>
            </div>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-primary-600 hover:text-primary-700 hover:underline"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
