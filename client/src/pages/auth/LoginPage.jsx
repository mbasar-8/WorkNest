import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";

import { loginSchema } from "../../schemas/auth/loginSchema";
import { login } from "../../api/auth";
import { useAuth } from "../../contexts/AuthContext";

export default function LoginPage() {
    const navigate = useNavigate();

    const { login: loginUser } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data) => {
        try {
            const response = await login(data);

            loginUser({
                user: response.data.user,
                token: response.data.token,
            });

            toast.success(response.message);

            navigate("/dashboard");
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed."
            );
        }
    };

    return (
        <section>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Welcome back
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Sign in to your WorkNest account.
                </p>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
            >
                <div>
                    <Label htmlFor="email">
                        Email
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        {...register("email")}
                    />

                    {errors.email && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div>
                    <Label htmlFor="password">
                        Password
                    </Label>

                    <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        {...register("password")}
                    />

                    {errors.password && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <Button type="submit">
                    Sign In
                </Button>
            </form>

            <div className="mt-6 space-y-3 text-center text-sm">
                <Link
                    to="/auth/forgot-password"
                    className="block font-medium text-violet-600 hover:text-violet-700"
                >
                    Forgot your password?
                </Link>

                <p className="text-gray-600">
                    Don't have an account?{" "}
                    <Link
                        to="/auth/register"
                        className="font-medium text-violet-600 hover:text-violet-700"
                    >
                        Create an account
                    </Link>
                </p>

                <p className="text-gray-600">
                    Need to verify your email?{" "}
                    <Link
                        to="/auth/verify-email"
                        className="font-medium text-violet-600 hover:text-violet-700"
                    >
                        Verify Email
                    </Link>
                </p>
            </div>
        </section>
    );
}
