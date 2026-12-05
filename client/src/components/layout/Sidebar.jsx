import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    ListTodo,
    User,
    LogOut,
} from "lucide-react";
import toast from "react-hot-toast";

import { logout as logoutApi } from "../../api/auth";
import { useAuth } from "../../contexts/AuthContext";

const menuItems = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Workspaces",
        path: "/workspaces",
        icon: BriefcaseBusiness,
    },
    {
        name: "Tasks",
        path: "/tasks",
        icon: ListTodo,
    },
    {
        name: "Profile",
        path: "/profile",
        icon: User,
    },
];

export default function Sidebar() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const currentYear = new Date().getFullYear();

    const handleLogout = async () => {
        try {
            await logoutApi();
        } catch (error) {
            console.error(error);
        } finally {
            logout();

            toast.success("Logged out successfully.");

            navigate("/login");
        }
    };

    return (
        <aside className="flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
            {/* Branding */}
            <div className="border-b border-gray-200 px-6 py-7">
                <img
                    src="/logo-dark.svg"
                    alt="WorkNest"
                    className="h-10 w-auto"
                />

                <p className="mt-5 text-sm leading-6 text-gray-600">
                    Manage your projects with confidence.
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6">
                <ul className="space-y-2">
                    {menuItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                                        ? "bg-violet-600 text-white shadow-sm"
                                        : "text-gray-700 hover:bg-gray-100 hover:text-violet-600"
                                    }`
                                }
                            >
                                <item.icon size={20} />
                                <span>{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer */}
            <div className="border-t border-gray-200 p-4">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-50"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}
