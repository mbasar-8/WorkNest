import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    UserRound,
    LogOut,
    X,
} from "lucide-react";
import toast from "react-hot-toast";

import { logout as logoutApi } from "../../api/auth";
import { useAuth } from "../../contexts/AuthContext";

const menuItems = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
        end: true,
    },
    {
        name: "Workspaces",
        path: "/workspaces",
        icon: BriefcaseBusiness,
    },
    {
        name: "Profile",
        path: "/profile",
        icon: UserRound,
        end: true,
    },
];

export default function Sidebar({ isOpen = false, onClose = () => { } }) {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        if (isLoggingOut) return;

        setIsLoggingOut(true);

        try {
            await logoutApi();
        } catch (error) {
            console.error("Logout request failed:", error);
        } finally {
            logout();
            onClose();
            toast.success("Logged out successfully.");
            navigate("/auth/login", { replace: true });
        }
    };

    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close navigation"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-gray-950/40 backdrop-blur-[2px] lg:hidden"
                />
            )}

            <aside
                id="app-sidebar"
                className={`
                    fixed inset-y-0 left-0 z-50 flex h-screen w-72
                    flex-col border-r border-gray-200 bg-white
                    transition-transform duration-300 ease-in-out
                    lg:w-64 lg:translate-x-0
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                {/* Branding */}
                <div className="flex h-20 shrink-0 items-center justify-between border-b border-gray-100 px-6">
                    <NavLink to="/dashboard" onClick={onClose}>
                        <img
                            src="/logo-dark.svg"
                            alt="WorkNest"
                            className="h-10 w-auto"
                        />
                    </NavLink>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 lg:hidden"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav
                    aria-label="Main navigation"
                    className="flex-1 overflow-y-auto px-4 py-6"
                >
                    <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                        Workspace
                    </p>

                    <ul className="space-y-1.5">
                        {menuItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <li key={item.path}>
                                    <NavLink
                                        to={item.path}
                                        end={item.end}
                                        onClick={onClose}
                                        className={({ isActive }) =>
                                            `group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${isActive
                                                ? "bg-indigo-50 text-indigo-700"
                                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                            }`
                                        }
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <Icon
                                                    size={19}
                                                    strokeWidth={isActive ? 2.2 : 1.8}
                                                    className={
                                                        isActive
                                                            ? "text-indigo-600"
                                                            : "text-gray-400 group-hover:text-gray-600"
                                                    }
                                                />

                                                <span>{item.name}</span>
                                            </>
                                        )}
                                    </NavLink>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Footer */}
                <div className="shrink-0 border-t border-gray-100 p-4">
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <LogOut size={19} />

                        <span>
                            {isLoggingOut ? "Logging out..." : "Logout"}
                        </span>
                    </button>
                </div>
            </aside>
        </>
    );
}
