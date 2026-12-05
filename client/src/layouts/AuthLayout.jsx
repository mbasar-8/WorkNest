import { Outlet } from "react-router-dom";
import Card from "../components/ui/Card";

export default function AuthLayout() {
    const currentYear = new Date().getFullYear();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 py-10">
            <img
                src="/logo-dark.svg"
                alt="WorkNest"
                className="h-12 w-auto"
            />

            <p className="mt-6 mb-8 text-center text-sm text-gray-600">
                Manage your projects with confidence.
            </p>

            <Card className="w-full max-w-md">
                <Outlet />
            </Card>

            <footer className="mt-8 text-center text-sm text-gray-500">
                © {currentYear} WorkNest. All rights reserved.
            </footer>
        </main>
    );
}
