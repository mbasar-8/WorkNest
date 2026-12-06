import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";
import FormError from "../../components/ui/FormError";

import { loginSchema } from "../../schemas/auth/loginSchema";
import { login } from "../../api/auth";
import { useAuth } from "../../contexts/AuthContext";

export default function LoginPage() {
    const navigate = useNavigate();
    const { login: loginUser } = useAuth();

    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            const response = await login(data);

            loginUser({
                user: response.data.user,
                token: response.data.token,
            });

            toast.success(response.message || "Welcome back!");

            navigate("/dashboard", { replace: true });
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed."
            );
        }
    };

    return (
        <section>
            <div className="mb-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <LockKeyhole size={23} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Welcome back
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Sign in to your WorkNest account and continue managing your work.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                    <Label htmlFor="email">Email address</Label>

                    <div className="relative">
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            {...register("email")}
                        />

                        <Mail
                            size={17}
                            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                    </div>

                    <FormError message={errors.email?.message} />
                </div>

                <div>
                    <div className="mb-1.5 flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>

                        <Link
                            to="/auth/forgot-password"
                            className="text-xs font-medium text-indigo-600 transition hover:text-indigo-700"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            {...register("password")}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword((value) => !value)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                        >
                            {showPassword ? (
                                <EyeOff size={18} />
                            ) : (
                                <Eye size={18} />
                            )}
                        </button>
                    </div>

                    <FormError message={errors.password?.message} />
                </div>

                <Button
                    type="submit"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    fullWidth
                >
                    Sign In
                </Button>
            </form>

            <div className="mt-7 border-t border-gray-100 pt-6 text-center">
                <p className="text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link
                        to="/auth/register"
                        className="font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                        Create an account
                    </Link>
                </p>

                <p className="mt-4 text-sm text-gray-500">
                    Need to verify your email?{" "}
                    <Link
                        to="/auth/verify-email"
                        className="font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        Verify email
                    </Link>
                </p>
            </div>
        </section>
    );
}
