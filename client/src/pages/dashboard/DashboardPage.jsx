import { useEffect, useState } from "react";
import {
    BriefcaseBusiness,
    FolderKanban,
    ListTodo,
    CheckSquare,
    CircleCheckBig,
    Clock3,
    TriangleAlert,
    RefreshCw,
} from "lucide-react";

import { useAuth } from "../../contexts/useAuth";
import { getDashboard } from "../../api/dashboard";
import StatCard from "../../components/dashboard/StatCard";
import Button from "../../components/ui/Button";

const statItems = [
    {
        key: "workspace_count",
        title: "Workspaces",
        description: "Total workspaces",
        icon: BriefcaseBusiness,
        iconBg: "bg-blue-50",
        iconColor: "text-blue-600",
    },
    {
        key: "project_count",
        title: "Projects",
        description: "Active projects",
        icon: FolderKanban,
        iconBg: "bg-brand-50",
        iconColor: "text-brand-600",
    },
    {
        key: "task_list_count",
        title: "Task Lists",
        description: "Project lists",
        icon: ListTodo,
        iconBg: "bg-amber-50",
        iconColor: "text-amber-600",
    },
    {
        key: "task_count",
        title: "Tasks",
        description: "Total tasks",
        icon: CheckSquare,
        iconBg: "bg-indigo-50",
        iconColor: "text-indigo-600",
    },
    {
        key: "completed_task_count",
        title: "Completed",
        description: "Finished tasks",
        icon: CircleCheckBig,
        iconBg: "bg-emerald-50",
        iconColor: "text-emerald-600",
    },
    {
        key: "pending_task_count",
        title: "Pending",
        description: "Waiting to finish",
        icon: Clock3,
        iconBg: "bg-orange-50",
        iconColor: "text-orange-600",
    },
    {
        key: "overdue_task_count",
        title: "Overdue",
        description: "Need attention",
        icon: TriangleAlert,
        iconBg: "bg-red-50",
        iconColor: "text-red-600",
    },
];

function DashboardSkeleton() {
    return (
        <div className="animate-pulse space-y-8">
            <div>
                <div className="h-4 w-32 rounded bg-gray-200" />
                <div className="mt-3 h-8 w-56 rounded-lg bg-gray-200" />
                <div className="mt-3 h-4 w-72 max-w-full rounded bg-gray-200" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 7 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-36 rounded-xl border border-gray-200 bg-white p-5"
                    >
                        <div className="flex justify-between">
                            <div className="space-y-3">
                                <div className="h-4 w-24 rounded bg-gray-200" />
                                <div className="h-8 w-16 rounded bg-gray-200" />
                            </div>
                            <div className="h-11 w-11 rounded-xl bg-gray-200" />
                        </div>
                        <div className="mt-4 h-3 w-28 rounded bg-gray-200" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function DashboardPage() {
    const { user } = useAuth();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [retryKey, setRetryKey] = useState(0);

    useEffect(() => {
        let isActive = true;

        const fetchDashboard = async () => {
            setLoading(true);
            setError(false);

            try {
                const response = await getDashboard();

                if (isActive) {
                    setDashboard(response.data ?? {});
                }
            } catch {
                if (isActive) {
                    setError(true);
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        fetchDashboard();

        return () => {
            isActive = false;
        };
    }, [retryKey]);

    if (loading) {
        return <DashboardSkeleton />;
    }

    if (error) {
        return (
            <div className="flex min-h-[360px] items-center justify-center">
                <div className="max-w-md text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
                        <TriangleAlert
                            size={26}
                            className="text-red-600"
                        />
                    </div>

                    <h2 className="mt-5 text-lg font-semibold text-text-primary">
                        Unable to load dashboard
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-text-secondary">
                        Something went wrong while loading your dashboard
                        information. Please try again.
                    </p>

                    <Button
                        type="button"
                        size="md"
                        fullWidth={false}
                        className="mt-5"
                        onClick={() => setRetryKey((value) => value + 1)}
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <section>
                <p className="text-sm font-semibold text-brand-600">
                    Welcome back
                </p>

                <h1 className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                    {user?.name || "Welcome to WorkNest"}
                </h1>

                <p className="mt-2 text-sm leading-6 text-text-secondary sm:text-base">
                    Here's an overview of what's happening across your
                    workspaces and projects.
                </p>
            </section>

            <section>
                <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold text-text-primary">
                            Workspace Overview
                        </h2>
                        <p className="mt-1 text-sm text-text-secondary">
                            A snapshot of your work and productivity.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statItems.map((item) => (
                        <StatCard
                            key={item.key}
                            title={item.title}
                            value={dashboard?.[item.key] ?? 0}
                            description={item.description}
                            icon={item.icon}
                            iconBg={item.iconBg}
                            iconColor={item.iconColor}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}
