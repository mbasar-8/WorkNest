import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MailCheck, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";
import FormError from "../../components/ui/FormError";

import { verifyEmailSchema } from "../../schemas/auth/verifyEmailSchema";
import { verifyEmail, resendEmailOtp } from "../../api/auth";

export default function VerifyEmailPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email ?? "";
    const [isResending, setIsResending] = useState(false);

    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(verifyEmailSchema),
        defaultValues: {
            email,
            otp: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            const response = await verifyEmail(data);

            toast.success(response.message || "Email verified successfully.");

            navigate("/auth/login", { replace: true });
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Email verification failed."
            );
        }
    };

    const handleResendOtp = async () => {
        const currentEmail = getValues("email")?.trim();

        if (!currentEmail) {
            toast.error("Please enter your email address first.");
            return;
        }

        if (isResending) return;

        setIsResending(true);

        try {
            const response = await resendEmailOtp({
                email: currentEmail,
            });

            toast.success(response.message || "A new OTP has been sent.");
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to resend OTP."
            );
        } finally {
            setIsResending(false);
        }
    };

    return (
        <section>
            <div className="mb-7">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <MailCheck size={23} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Verify your email
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Enter the six-digit verification code sent to your email address.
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

                <div>
                    <Label htmlFor="otp">Verification code</Label>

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

                    <p className="mt-2 text-xs text-gray-500">
                        Enter the 6-digit code from your email.
                    </p>
                </div>

                <Button
                    type="submit"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    fullWidth
                >
                    Verify Email
                </Button>

                <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={isResending}
                    className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <RefreshCw
                        size={15}
                        className={isResending ? "animate-spin" : ""}
                    />

                    {isResending ? "Sending..." : "Resend verification code"}
                </button>
            </form>

            <p className="mt-5 border-t border-gray-100 pt-5 text-center text-sm text-gray-600">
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
