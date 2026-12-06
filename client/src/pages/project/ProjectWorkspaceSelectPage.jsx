import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    FolderKanban,
    ArrowRight,
    ArrowLeft,
    RefreshCw,
} from "lucide-react";
import { toast } from "react-hot-toast";

import { getWorkspaces } from "../../api/workspace";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import WorkspaceSkeleton from "../../components/workspace/WorkspaceSkeleton";
import WorkspaceEmpty from "../../components/workspace/WorkspaceEmpty";

export default function ProjectWorkspaceSelectPage() {
    const [workspaces, setWorkspaces] = useState([]);
    const [error, setError] = useState("");
    const [loaded, setLoaded] = useState(false);
    const [retryKey, setRetryKey] = useState(0);

    useEffect(() => {
        let isMounted = true;

        const fetchWorkspaces = async () => {
            try {
                setError("");

                const response = await getWorkspaces();

                if (isMounted) {
                    setWorkspaces(response.data ?? []);
                }
            } catch (err) {
                if (isMounted) {
                    const message =
                        err.response?.data?.message ??
                        "Failed to load workspaces.";

                    setError(message);
                    toast.error(message);
                }
            } finally {
                if (isMounted) {
                    setLoaded(true);
                }
            }
        };

        fetchWorkspaces();

        return () => {
            isMounted = false;
        };
    }, [retryKey]);

    const loading = !loaded;

    return (
        <div className="space-y-8">
            <div className="space-y-4">
                <Link
                    to="/workspaces"
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
                >
                    <ArrowLeft size={17} />
                    Back to Workspaces
                </Link>

                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
                        <FolderKanban size={16} />
                        Project Management
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Select a Workspace
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Choose a workspace to view and manage its projects.
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <WorkspaceSkeleton key={index} />
                    ))}
                </div>
            ) : error ? (
                <Card padding="lg">
                    <div className="flex flex-col items-center py-8 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <RefreshCw size={22} />
                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-gray-900">
                            Unable to load workspaces
                        </h2>

                        <p className="mt-2 max-w-md text-sm text-gray-500">
                            {error}
                        </p>

                        <Button
                            type="button"
                            variant="secondary"
                            fullWidth={false}
                            className="mt-5"
                            onClick={() => {
                                setLoaded(false);
                                setRetryKey((current) => current + 1);
                            }}
                        >
                            Try Again
                        </Button>
                    </div>
                </Card>
            ) : workspaces.length === 0 ? (
                <WorkspaceEmpty />
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {workspaces.map((workspace) => (
                        <Link
                            key={workspace.id}
                            to={`/workspaces/${workspace.slug}/projects`}
                            className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                        >
                            <Card
                                padding="lg"
                                shadow="sm"
                                variant="default"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
                                        <FolderKanban size={22} />
                                    </div>

                                    <ArrowRight
                                        size={19}
                                        className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                                    />
                                </div>

                                <h2 className="mt-5 truncate text-lg font-semibold text-gray-900 group-hover:text-indigo-700">
                                    {workspace.name}
                                </h2>

                                <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-gray-500">
                                    {workspace.description ||
                                        "Manage and organize projects in this workspace."}
                                </p>

                                <div className="mt-5 border-t border-gray-100 pt-4">
                                    <span className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600">
                                        View Projects
                                        <ArrowRight size={15} />
                                    </span>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
