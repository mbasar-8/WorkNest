import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";

import { verifyEmailSchema } from "../../schemas/auth/verifyEmailSchema";
import {
    verifyEmail,
    resendEmailOtp,
} from "../../api/auth";

export default function VerifyEmailPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email ?? "";

    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors },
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

            toast.success(response.message);

            navigate("/auth/login");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Email verification failed."
            );
        }
    };

    const handleResendOtp = async () => {
        const email = getValues("email");

        if (!email) {
            toast.error(
                "Please enter your email address first."
            );

            return;
        }

        try {
            const response = await resendEmailOtp({
                email,
            });

            toast.success(response.message);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to resend OTP."
            );
        }
    };

    return (
        <section>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Verify Your Email
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Enter the verification code sent to
                    your email address.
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
                    <Label htmlFor="otp">
                        Verification Code
                    </Label>

                    <Input
                        id="otp"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="Enter the 6-digit OTP"
                        {...register("otp")}
                    />

                    {errors.otp && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.otp.message}
                        </p>
                    )}
                </div>

                <Button type="submit">
                    Verify Email
                </Button>

                <div className="space-y-4 pt-2">
                    <button
                        type="button"
                        onClick={handleResendOtp}
                        className="w-full text-sm font-medium text-violet-600 transition hover:text-violet-700"
                    >
                        Resend OTP
                    </button>

                    <p className="text-center text-sm text-gray-600">
                        Back to{" "}
                        <Link
                            to="/auth/login"
                            className="font-medium text-violet-600 hover:text-violet-700"
                        >
                            Sign In
                        </Link>
                    </p>
                </div>
            </form>
        </section>
    );
}
