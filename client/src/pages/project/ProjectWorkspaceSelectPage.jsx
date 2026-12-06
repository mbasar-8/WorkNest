import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    FolderKanban,
    ArrowRight,
    ArrowLeft,
} from "lucide-react";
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
                    error.response?.data?.message ??
                    "Failed to load workspaces."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchWorkspaces();
    }, []);

    return (
        <div className="space-y-8">
            <div className="space-y-5">
                <Link
                    to="/workspaces"
                    className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 transition hover:text-violet-700"
                >
                    <ArrowLeft size={18} />
                    Back to Workspaces
                </Link>

                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        Select a Workspace
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Choose a workspace to manage its projects.
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <ProjectSkeleton key={index} />
                    ))}
                </div>
            ) : workspaces.length === 0 ? (
                <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white px-6 py-16 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100">
                        <FolderKanban
                            size={30}
                            className="text-violet-600"
                        />
                    </div>

                    <h2 className="mt-6 text-2xl font-bold text-gray-900">
                        No workspaces found
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                        Create a workspace before managing projects.
                    </p>

                    <Link
                        to="/workspaces/create"
                        className="mt-8 inline-flex items-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
                    >
                        Create Workspace
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {workspaces.map((workspace) => (
                        <Link
                            key={workspace.id}
                            to={`/workspaces/${workspace.slug}/projects`}
                            className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg"
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100">
                                    <FolderKanban
                                        size={22}
                                        className="text-violet-600"
                                    />
                                </div>

                                <ArrowRight
                                    size={20}
                                    className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-violet-600"
                                />
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900">
                                {workspace.name}
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-gray-500">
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
