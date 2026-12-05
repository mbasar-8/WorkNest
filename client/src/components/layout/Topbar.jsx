import { useAuth } from "../../contexts/AuthContext";

export default function Topbar() {
    const { user } = useAuth();

    return (
        <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
            <div>
                <p className="text-sm font-medium text-violet-600">
                    Welcome back 👋
                </p>

                <h1 className="mt-1 text-2xl font-bold text-gray-900">
                    {user?.name}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Here's what's happening in your workspace today.
                </p>
            </div>

            <button
                type="button"
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-2 pr-4 transition-all duration-200 hover:border-violet-300 hover:bg-violet-50"
            >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 text-base font-semibold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                </div>

                <div className="hidden text-left md:block">
                    <p className="text-sm font-semibold text-gray-900">
                        {user?.name}
                    </p>

                    <p className="text-xs text-gray-500">
                        My Account
                    </p>
                </div>
            </button>
        </header>
    );
}
