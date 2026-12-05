import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";

import { forgotPasswordSchema } from "../../schemas/auth/forgotPasswordSchema";
import { forgotPassword } from "../../api/auth";

export default function ForgotPasswordPage() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data) => {
        try {
            const response = await forgotPassword(data);

            toast.success(response.message);

            navigate("/auth/reset-password", {
                state: {
                    email: data.email,
                },
            });
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to send password reset OTP."
            );
        }
    };

    return (
        <section>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Forgot Password
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Enter your email address and we'll send you a
                    password reset OTP.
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

                <Button type="submit">
                    Send Reset OTP
                </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
                Remember your password?{" "}
                <Link
                    to="/auth/login"
                    className="font-medium text-violet-600 hover:text-violet-700"
                >
                    Sign In
                </Link>
            </p>
        </section>
    );
}
