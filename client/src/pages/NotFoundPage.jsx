import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";

export default function NotFoundPage() {
    const hasToken = Boolean(localStorage.getItem("token"));

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
            <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100">
                    <FileQuestion
                        size={40}
                        className="text-violet-600"
                    />
                </div>

                <h1 className="mt-6 text-5xl font-bold tracking-tight text-gray-900">
                    404
                </h1>

                <h2 className="mt-3 text-xl font-semibold text-gray-900">
                    Page Not Found
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    The page you are looking for doesn't exist,
                    has been moved, or the URL may be incorrect.
                </p>

                <Link
                    to={hasToken ? "/dashboard" : "/"}
                    className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
                >
                    {hasToken
                        ? "Go to Dashboard"
                        : "Go to Home"}
                </Link>
            </div>
        </div>
    );
}
