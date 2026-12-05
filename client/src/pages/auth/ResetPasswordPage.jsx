import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";

import { resetPasswordSchema } from "../../schemas/auth/resetPasswordSchema";
import { resetPassword } from "../../api/auth";

export default function ResetPasswordPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email ?? "";

    const {
        register,
        handleSubmit,
        formState: { errors },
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
                password_confirmation:
                    data.passwordConfirmation,
            });

            toast.success(response.message);

            navigate("/auth/login");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Password reset failed."
            );
        }
    };

    return (
        <section>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Reset Password
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Enter your email, OTP, and your new password.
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
                        Reset OTP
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

                <div>
                    <Label htmlFor="password">
                        New Password
                    </Label>

                    <Input
                        id="password"
                        type="password"
                        placeholder="Enter your new password"
                        {...register("password")}
                    />

                    {errors.password && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <div>
                    <Label htmlFor="passwordConfirmation">
                        Confirm New Password
                    </Label>

                    <Input
                        id="passwordConfirmation"
                        type="password"
                        placeholder="Confirm your new password"
                        {...register("passwordConfirmation")}
                    />

                    {errors.passwordConfirmation && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.passwordConfirmation.message}
                        </p>
                    )}
                </div>

                <Button type="submit">
                    Reset Password
                </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
                Back to{" "}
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
