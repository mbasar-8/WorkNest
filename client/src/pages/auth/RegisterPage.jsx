import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";

import { registerSchema } from "../../schemas/auth/registerSchema";
import { register as registerUser } from "../../api/auth";

export default function RegisterPage() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data) => {
        try {
            await registerUser({
                name: data.name,
                email: data.email,
                password: data.password,
                password_confirmation:
                    data.passwordConfirmation,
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
                error.response?.data?.message ||
                "Registration failed."
            );
        }
    };

    return (
        <section>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Create Account
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Create your WorkNest account.
                </p>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
            >

                <div>
                    <Label htmlFor="name">
                        Full Name
                    </Label>

                    <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        {...register("name")}
                    />

                    {errors.name && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.name.message}
                        </p>
                    )}
                </div>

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

                <div>
                    <Label htmlFor="passwordConfirmation">
                        Confirm Password
                    </Label>

                    <Input
                        id="passwordConfirmation"
                        type="password"
                        placeholder="Confirm your password"
                        {...register("passwordConfirmation")}
                    />

                    {errors.passwordConfirmation && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.passwordConfirmation.message}
                        </p>
                    )}
                </div>

                <Button type="submit">
                    Create Account
                </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
                Already have an account?{" "}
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
