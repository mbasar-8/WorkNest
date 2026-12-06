import { Navigate, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
    const hasToken = Boolean(localStorage.getItem("token"));

    if (hasToken) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
            <div className="w-full max-w-2xl text-center">
                <img
                    src="/logo-dark.svg"
                    alt="WorkNest"
                    className="mx-auto h-16 w-auto"
                />

                <h1 className="mt-10 text-5xl font-bold tracking-tight text-gray-900">
                    Manage Projects with Confidence
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                    WorkNest helps you organize workspaces, projects,
                    task lists, and tasks in one clean and collaborative
                    workspace.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                        to="/auth/login"
                        className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
                    >
                        Sign In
                    </Link>

                    <Link
                        to="/auth/register"
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                    >
                        Create Account
                        <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="mt-16 border-t border-gray-200 pt-8">
                    <p className="text-sm text-gray-500">
                        Organize your workspaces, collaborate with your team,
                        and track every task in one place.
                    </p>
                </div>
            </div>
        </div>
    );
}
