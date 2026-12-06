import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";
import FormError from "../../components/ui/FormError";

import { registerSchema } from "../../schemas/auth/registerSchema";
import { register as registerUser } from "../../api/auth";

export default function RegisterPage() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            passwordConfirmation: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            await registerUser({
                name: data.name,
                email: data.email,
                password: data.password,
                password_confirmation: data.passwordConfirmation,
            });

            toast.success(
                "Registration successful. Please verify your email."
            );

            navigate("/auth/verify-email", {
                state: {
                    email: data.email,
                },
            });
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Registration failed."
            );
        }
    };

    return (
        <section>
            <div className="mb-7">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <UserPlus size={23} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Create your account
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Get started with WorkNest and bring your team's work together.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <Label htmlFor="name">Full name</Label>

                    <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        {...register("name")}
                    />

                    <FormError message={errors.name?.message} />
                </div>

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
                    <Label htmlFor="password">Password</Label>

                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a strong password"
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
                        Use at least 8 characters with uppercase, lowercase,
                        a number and a special character.
                    </p>
                </div>

                <div>
                    <Label htmlFor="passwordConfirmation">
                        Confirm password
                    </Label>

                    <div className="relative">
                        <Input
                            id="passwordConfirmation"
                            type={showConfirmation ? "text" : "password"}
                            placeholder="Re-enter your password"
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
                        Create Account
                    </Button>
                </div>
            </form>

            <p className="mt-7 border-t border-gray-100 pt-6 text-center text-sm text-gray-600">
                Already have an account?{" "}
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
