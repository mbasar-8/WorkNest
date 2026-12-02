import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FolderKanban, ArrowRight } from "lucide-react";
import { toast } from "react-hot-toast";

import { getWorkspaces } from "../../api/workspace";
import ProjectSkeleton from "../../components/project/ProjectSkeleton";

export default function ProjectWorkspaceSelectPage() {
    const [workspaces, setWorkspaces] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWorkspaces = async () => {
            try {
                const response = await getWorkspaces();
                setWorkspaces(response.data);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to load workspaces."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchWorkspaces();
    }, []);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Select a Workspace
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Choose a workspace to manage its projects.
                </p>
            </div>

            {loading ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <ProjectSkeleton key={index} />
                    ))}
                </div>
            ) : workspaces.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                    <FolderKanban
                        size={36}
                        className="mx-auto mb-3 text-gray-400"
                    />

                    <h3 className="font-semibold text-gray-900">
                        No workspaces found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Create a workspace before managing projects.
                    </p>

                    <Link
                        to="/workspaces/create"
                        className="mt-5 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                    >
                        Create Workspace
                    </Link>
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {workspaces.map((workspace) => (
                        <Link
                            key={workspace.id}
                            to={`/workspaces/${workspace.slug}/projects`}
                            className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                    <FolderKanban size={22} />
                                </div>

                                <ArrowRight
                                    size={20}
                                    className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                                />
                            </div>

                            <h3 className="font-semibold text-gray-900">
                                {workspace.name}
                            </h3>

                            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                                {workspace.description ||
                                    "Manage projects in this workspace."}
                            </p>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
