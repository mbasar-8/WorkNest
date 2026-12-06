import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";
import FormError from "../../components/ui/FormError";

import { resetPasswordSchema } from "../../schemas/auth/resetPasswordSchema";
import { resetPassword } from "../../api/auth";

export default function ResetPasswordPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email ?? "";

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            email,
            otp: "",
            password: "",
            passwordConfirmation: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            const response = await resetPassword({
                email: data.email,
                otp: data.otp,
                password: data.password,
                password_confirmation: data.passwordConfirmation,
            });

            toast.success(response.message || "Password reset successfully.");

            navigate("/auth/login", { replace: true });
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Password reset failed."
            );
        }
    };

    return (
        <section>
            <div className="mb-7">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <LockKeyhole size={23} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Reset your password
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Enter the reset code sent to your email and choose a new password.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

                <div>
                    <Label htmlFor="otp">Reset code</Label>

                    <Input
                        id="otp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="000000"
                        {...register("otp")}
                    />

                    <FormError message={errors.otp?.message} />
                </div>

                <div>
                    <Label htmlFor="password">New password</Label>

                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your new password"
                            autoComplete="new-password"
                            {...register("password")}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword((value) => !value)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    <FormError message={errors.password?.message} />

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                        At least 8 characters, including uppercase, lowercase,
                        a number and a special character.
                    </p>
                </div>

                <div>
                    <Label htmlFor="passwordConfirmation">
                        Confirm new password
                    </Label>

                    <div className="relative">
                        <Input
                            id="passwordConfirmation"
                            type={showConfirmation ? "text" : "password"}
                            placeholder="Re-enter your new password"
                            autoComplete="new-password"
                            {...register("passwordConfirmation")}
                        />

                        <button
                            type="button"
                            onClick={() => setShowConfirmation((value) => !value)}
                            aria-label={showConfirmation ? "Hide password" : "Show password"}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        >
                            {showConfirmation ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    <FormError message={errors.passwordConfirmation?.message} />
                </div>

                <div className="pt-2">
                    <Button
                        type="submit"
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        fullWidth
                    >
                        Reset Password
                    </Button>
                </div>
            </form>

            <p className="mt-6 border-t border-gray-100 pt-5 text-center text-sm text-gray-600">
                Back to{" "}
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
