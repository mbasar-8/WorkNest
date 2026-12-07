import { Link } from "react-router-dom";
import {
    ArrowLeft,
    FileQuestion,
    House,
} from "lucide-react";

export default function NotFoundPage() {
    const hasToken = Boolean(localStorage.getItem("token"));

    return (
        <main className="flex min-h-screen items-center justify-center bg-background px-5 py-12">
            <div className="w-full max-w-lg rounded-2xl border border-border bg-white px-6 py-12 text-center shadow-sm sm:px-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50">
                    <FileQuestion
                        size={30}
                        className="text-brand-600"
                    />
                </div>

                <p className="mt-7 text-sm font-semibold tracking-widest text-brand-600">
                    ERROR 404
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                    Page not found
                </h1>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-text-secondary">
                    The page you're looking for doesn't exist or may have
                    been moved. Check the URL or return to a page you can
                    access.
                </p>

                <Link
                    to={hasToken ? "/dashboard" : "/"}
                    className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                    {hasToken ? (
                        <>
                            <ArrowLeft size={17} />
                            Back to Dashboard
                        </>
                    ) : (
                        <>
                            <House size={17} />
                            Back to Home
                        </>
                    )}
                </Link>

                <p className="mt-6 text-xs text-text-muted">
                    If you believe this is a mistake, check the address
                    and try again.
                </p>
            </div>
        </main>
    );
}
