import { Outlet } from "react-router-dom";

import Card from "../components/ui/Card";

export default function AuthLayout() {
    const currentYear = new Date().getFullYear();

    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gray-50 px-4 py-10 sm:px-6">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-violet-100/50 blur-3xl"
            />

            <div className="relative z-10 flex w-full max-w-md flex-col items-center">
                <img
                    src="/logo-dark.svg"
                    alt="WorkNest"
                    className="h-11 w-auto"
                />

                <p className="mb-8 mt-4 text-center text-sm leading-6 text-gray-500">
                    Manage your projects with confidence.
                </p>

                <Card className="w-full">
                    <Outlet />
                </Card>

                <footer className="mt-8 text-center text-xs text-gray-400">
                    © {currentYear} WorkNest. All rights reserved.
                </footer>
            </div>
        </main>
    );
}
