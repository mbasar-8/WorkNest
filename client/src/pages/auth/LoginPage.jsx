import { useForm } from "react-hook-form";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Label from "../../components/ui/Label";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../schemas/auth/loginSchema";
import { login } from "../../api/auth";

export default function LoginPage() {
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

        console.log(response);
    } catch (error) {
        console.error(error.response?.data ?? error);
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
        </section>
    );
}
