import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";
import FormError from "../../components/ui/FormError";

import { forgotPasswordSchema } from "../../schemas/auth/forgotPasswordSchema";
import { forgotPassword } from "../../api/auth";

export default function ForgotPasswordPage() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            const response = await forgotPassword(data);

            toast.success(response.message || "Password reset OTP sent.");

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
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <KeyRound size={23} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Forgot password?
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    No worries. Enter your email address and we'll send you a
                    password reset code.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                    <Label htmlFor="email">Email address</Label>

                    <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        {...register("email")}
                    />

                    <FormError message={errors.email?.message} />
                </div>

                <Button
                    type="submit"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    fullWidth
                >
                    Send Reset Code
                </Button>
            </form>

            <p className="mt-7 border-t border-gray-100 pt-6 text-center text-sm text-gray-600">
                Remember your password?{" "}
                <Link
                    to="/auth/login"
                    className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                    Sign In
                </Link>
            </p>
        </section>
    );
}
