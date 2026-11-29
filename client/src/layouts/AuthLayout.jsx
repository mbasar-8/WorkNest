import { Outlet } from "react-router-dom";

import Card from "../components/ui/Card";

export default function AuthLayout() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
            <Card className="w-full max-w-md">
                <Outlet />
            </Card>
        </main>
    );
}
