import { useAuth } from "../../contexts/AuthContext";
import { useEffect, useState } from "react";
import { getDashboard } from "../../api/dashboard";
import {
    BriefcaseBusiness,
    FolderKanban,
    ListTodo,
    CheckSquare,
    CircleCheckBig,
    Clock3,
    TriangleAlert,
} from "lucide-react";

import StatCard from "../../components/dashboard/StatCard";

export default function DashboardPage() {
    const { user } = useAuth();
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await getDashboard();
                setDashboard(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <div className="space-y-8">
                <div>
                    <div className="h-8 w-48 animate-pulse rounded-lg bg-gray-200" />
                    <div className="mt-3 h-4 w-72 animate-pulse rounded bg-gray-200" />
                </div>

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {Array.from({ length: 7 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-40 animate-pulse rounded-xl border border-gray-200 bg-white"
                        />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="mb-8">
                <p className="text-sm font-medium text-violet-600">
                    Welcome back 👋
                </p>

                <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
                    {user?.name}
                </h1>

                <p className="mt-2 text-gray-500">
                    Here's what's happening in your workspace today.
                </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Workspaces"
                    value={dashboard.workspace_count}
                    description="Total workspaces"
                    icon={BriefcaseBusiness}
                    iconBg="bg-blue-100"
                    iconColor="text-blue-600"
                />

                <StatCard
                    title="Projects"
                    value={dashboard.project_count}
                    description="Active projects"
                    icon={FolderKanban}
                    iconBg="bg-violet-100"
                    iconColor="text-violet-600"
                />

                <StatCard
                    title="Task Lists"
                    value={dashboard.task_list_count}
                    description="Project lists"
                    icon={ListTodo}
                    iconBg="bg-amber-100"
                    iconColor="text-amber-600"
                />

                <StatCard
                    title="Tasks"
                    value={dashboard.task_count}
                    description="Total tasks"
                    icon={CheckSquare}
                    iconBg="bg-indigo-100"
                    iconColor="text-indigo-600"
                />

                <StatCard
                    title="Completed"
                    value={dashboard.completed_task_count}
                    description="Finished tasks"
                    icon={CircleCheckBig}
                    iconBg="bg-green-100"
                    iconColor="text-green-600"
                />

                <StatCard
                    title="Pending"
                    value={dashboard.pending_task_count}
                    description="Waiting to finish"
                    icon={Clock3}
                    iconBg="bg-orange-100"
                    iconColor="text-orange-600"
                />

                <StatCard
                    title="Overdue"
                    value={dashboard.overdue_task_count}
                    description="Need attention"
                    icon={TriangleAlert}
                    iconBg="bg-red-100"
                    iconColor="text-red-600"
                />
            </div>
        </>
    );
}
