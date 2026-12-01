import { useEffect, useState } from "react";

import { getWorkspaces } from "../../api/workspace";

import WorkspaceCard from "../../components/workspace/WorkspaceCard";
import WorkspaceEmpty from "../../components/workspace/WorkspaceEmpty";
import WorkspaceSkeleton from "../../components/workspace/WorkspaceSkeleton";
import { Link } from "react-router-dom";

export default function WorkspaceListPage() {
    const [workspaces, setWorkspaces] = useState([]);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(true);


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
    <div>
        <div className="mb-8 flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">
                    Workspaces
                </h1>

                <p className="mt-2 text-gray-500">
                    Manage all your workspaces.
                </p>
            </div>

            <Link
    to="/workspaces/create"
    className="rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700"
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
            />
        ))}
    </div>
)}
    </div>
);
}
