import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { useAuthStore } from "../../stores/authStore";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import axios from "axios";

// Validation schema
const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      // For demo purposes, if the backend isn't reachable, mock the login
      try {
        // Attempt real login
        const response = await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/login`,
          data
        );
        const { user, tokens } = response.data.data;
        setAuth(user, tokens.accessToken, tokens.refreshToken);
        toast.success(`Welcome back, ${user.firstName}!`);
      } catch (error: any) {
        // Fallback for demo if backend is down (remove in production)
        if (error.code === "ERR_NETWORK" || error.response?.status >= 500) {
          console.warn("Backend unavailable, using mock login");
          // Mock successful login
          const mockUser = {
            id: "1",
            email: data.email,
            firstName: "Admin",
            lastName: "User",
            roles: ["admin"],
            permissions: ["*"],
            tenantId: "1",
            tenantName: "Demo Company",
          };
          setAuth(mockUser, "mock-access-token", "mock-refresh-token");
          toast.success("Login successful (Mock Mode)");
        } else {
          throw error;
        }
      }

      navigate("/dashboard");
    } catch (error: any) {
      const message =
        error.response?.data?.error?.message || "Invalid email or password";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-center text-white">
          <div className="mx-auto w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <span className="text-3xl font-bold">P</span>
          </div>
          <h1 className="text-2xl font-bold">Welcome Back!</h1>
          <p className="text-primary-100 mt-2">
            Sign in to manage your payroll
          </p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              placeholder="name@company.com"
              leftIcon={<FiMail size={18} />}
              error={errors.email}
              {...register("email")}
            />

            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              leftIcon={<FiLock size={18} />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              }
              error={errors.password}
              {...register("password")}
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                />
                <span className="text-slate-500 group-hover:text-slate-700">
                  Remember me
                </span>
              </label>
              <Link
                to="/forgot-password"
                className="font-medium text-primary-600 hover:text-primary-700 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
              Sign In
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-medium text-primary-600 hover:text-primary-700 hover:underline"
            >
              Create Company Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
