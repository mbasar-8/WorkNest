import { useAuth } from "../../contexts/AuthContext";

export default function Topbar() {
    const { user } = useAuth();

    return (
        <header className="flex h-16 items-center justify-end border-b border-gray-200 bg-white px-8">
            <button
                type="button"
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-2 pr-4 transition-all duration-200 hover:border-violet-300 hover:bg-violet-50"
            >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-sm font-semibold text-white">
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
