import { useAuth } from "../../contexts/AuthContext";

export default function Topbar() {
    const { user } = useAuth();

    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-6">
            <div>
                <h2 className="text-lg font-semibold text-gray-900">
                    Welcome back 👋
                </h2>

                <p className="text-sm text-gray-500">
                    {user?.name}
                </p>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                </div>
            </div>
        </header>
    );
}
