import { Menu, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";

export default function Topbar({ onMenuClick = () => { } }) {
    const { user } = useAuth();

    const userName = user?.name || "User";
    const initial = userName.charAt(0).toUpperCase();

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
            {/* Mobile menu */}
            <button
                type="button"
                onClick={onMenuClick}
                aria-label="Open navigation menu"
                aria-controls="app-sidebar"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 lg:hidden"
            >
                <Menu size={22} />
            </button>

            {/* Desktop page area */}
            <div className="hidden lg:block">
                <p className="text-sm font-medium text-gray-500">
                    Welcome back,
                    <span className="ml-1 font-semibold text-gray-900">
                        {userName}
                    </span>
                </p>
            </div>

            {/* User profile */}
            <NavLink
                to="/profile"
                aria-label="View your profile"
                className="group flex items-center gap-3 rounded-xl p-1.5 pr-3 transition-colors hover:bg-gray-50"
            >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-200/70">
                    {initial}
                </div>

                <div className="hidden text-left sm:block">
                    <p className="max-w-40 truncate text-sm font-semibold text-gray-800">
                        {userName}
                    </p>

                    <p className="text-xs text-gray-500">
                        My Account
                    </p>
                </div>

                <UserRound
                    size={16}
                    className="hidden text-gray-400 transition-colors group-hover:text-indigo-600 sm:block"
                />
            </NavLink>
        </header>
    );
}
