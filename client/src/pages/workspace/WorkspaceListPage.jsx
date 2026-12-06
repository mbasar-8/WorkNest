import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

import {
    getWorkspaces,
    deleteWorkspace,
} from "../../api/workspace";

import WorkspaceCard from "../../components/workspace/WorkspaceCard";
import WorkspaceEmpty from "../../components/workspace/WorkspaceEmpty";
import WorkspaceSkeleton from "../../components/workspace/WorkspaceSkeleton";
import DeleteWorkspaceDialog from "../../components/workspace/DeleteWorkspaceDialog";

export default function WorkspaceListPage() {
    const [workspaces, setWorkspaces] = useState([]);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(true);

    const [selectedWorkspace, setSelectedWorkspace] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    useEffect(() => {
        const fetchWorkspaces = async () => {
            try {
                const response = await getWorkspaces();

                setWorkspaces(response.data);
                setMeta(response.meta);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchWorkspaces();
    }, []);

    const handleDelete = async () => {
        if (!selectedWorkspace) {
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

    if (loading) {
        return (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <WorkspaceSkeleton key={index} />
                ))}
            </div>
        );
    }

    return (
        <>
            <DeleteWorkspaceDialog
                open={!!selectedWorkspace}
                workspace={selectedWorkspace}
                loading={deleteLoading}
                onClose={() => setSelectedWorkspace(null)}
                onConfirm={handleDelete}
            />

            <div>
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Workspaces
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Organize your projects inside dedicated workspaces.
                        </p>
                    </div>

                    <Link
                        to="/workspaces/create"
                        className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
                    >
                        + New Workspace
                    </Link>
                </div>

                {workspaces.length === 0 ? (
                    <WorkspaceEmpty />
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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
