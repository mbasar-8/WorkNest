import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    FolderKanban,
    ListTodo,
    User,
} from "lucide-react";

import { LogOut } from "lucide-react";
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
        name: "Projects",
        path: "/projects",
        icon: FolderKanban,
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
        <aside className="flex h-screen w-64 flex-col border-r bg-white">
            <div className="border-b p-6">
                <h1 className="text-2xl font-bold text-indigo-600">
                    WorkNest
                </h1>
            </div>

            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {menuItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-4 py-2 transition ${
                                        isActive
                                            ? "bg-indigo-600 text-white"
                                            : "text-gray-700 hover:bg-gray-100"
                                    }`
                                }
                            >
                                <item.icon size={18} />
                                <span>{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="border-t p-4">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-red-600 transition hover:bg-red-50"
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}
