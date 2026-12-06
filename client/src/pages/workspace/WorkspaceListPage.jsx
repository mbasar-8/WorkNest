import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

import {
    getWorkspaces,
    deleteWorkspace,
} from "../../api/workspace";

import Button from "../../components/ui/Button";
import WorkspaceCard from "../../components/workspace/WorkspaceCard";
import WorkspaceEmpty from "../../components/workspace/WorkspaceEmpty";
import WorkspaceSkeleton from "../../components/workspace/WorkspaceSkeleton";
import DeleteWorkspaceDialog from "../../components/workspace/DeleteWorkspaceDialog";

export default function WorkspaceListPage() {
    const [workspaces, setWorkspaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);

    const [selectedWorkspace, setSelectedWorkspace] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchWorkspaces = async () => {
            try {
                const response = await getWorkspaces();

                if (!isMounted) return;

                setWorkspaces(response.data ?? []);
                setFetchError(false);
            } catch (error) {
                if (!isMounted) return;

                console.error("Failed to load workspaces:", error);

                setFetchError(true);

                toast.error(
                    error.response?.data?.message ??
                    "Failed to load workspaces."
                );
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchWorkspaces();

        return () => {
            isMounted = false;
        };
    }, [reloadKey]);

    const handleRetry = () => {
        setLoading(true);
        setFetchError(false);
        setReloadKey((previous) => previous + 1);
    };

    const handleDelete = async () => {
        if (!selectedWorkspace || deleteLoading) {
            return;
        }

        setDeleteLoading(true);

        try {
            const response = await deleteWorkspace(
                selectedWorkspace.slug
            );

            toast.success(response.message);

            setWorkspaces((previous) =>
                previous.filter(
                    (item) => item.id !== selectedWorkspace.id
                )
            );

            setSelectedWorkspace(null);
        } catch (error) {
            toast.error(
                error.response?.data?.message ??
                "Failed to delete workspace."
            );
        } finally {
            setDeleteLoading(false);
        }
    };

    return (
        <>
            <DeleteWorkspaceDialog
                open={Boolean(selectedWorkspace)}
                workspace={selectedWorkspace}
                loading={deleteLoading}
                onClose={() => {
                    if (!deleteLoading) {
                        setSelectedWorkspace(null);
                    }
                }}
                onConfirm={handleDelete}
            />

            <div className="space-y-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Workspaces
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                            Organize your projects, manage your work, and
                            collaborate with your team in dedicated workspaces.
                        </p>
                    </div>

                    <Link
                        to="/workspaces/create"
                        className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
                    >
                        <Plus size={18} />
                        New Workspace
                    </Link>
                </div>

                {loading ? (
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <WorkspaceSkeleton key={index} />
                        ))}
                    </div>
                ) : fetchError ? (
                    <div className="rounded-2xl border border-gray-200 bg-white px-6 py-14 text-center">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Couldn't load workspaces
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                            Something went wrong while loading your workspaces.
                            Please check your connection and try again.
                        </p>

                        <div className="mt-6">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleRetry}
                                fullWidth={false}
                            >
                                <RefreshCw size={16} />
                                Try Again
                            </Button>
                        </div>
                    </div>
                ) : workspaces.length === 0 ? (
                    <WorkspaceEmpty />
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {workspaces.map((workspace) => (
                            <WorkspaceCard
                                key={workspace.id}
                                workspace={workspace}
                                onDelete={setSelectedWorkspace}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
