import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Plus,
    FolderKanban,
    ArrowLeft,
} from "lucide-react";
import { toast } from "react-hot-toast";

import {
    getProjects,
    deleteProject,
} from "../../api/project";

import ProjectCard from "../../components/project/ProjectCard";
import ProjectEmpty from "../../components/project/ProjectEmpty";
import ProjectSkeleton from "../../components/project/ProjectSkeleton";
import DeleteProjectDialog from "../../components/project/DeleteProjectDialog";

export default function ProjectListPage() {
    const { workspaceSlug } = useParams();

    const [projects, setProjects] = useState([]);
    const [meta, setMeta] = useState(null);

    const [page, setPage] = useState(1);

    const [loading, setLoading] = useState(true);

    const [selectedProject, setSelectedProject] =
        useState(null);

    const [deleteLoading, setDeleteLoading] =
        useState(false);

    const [deletingSlug, setDeletingSlug] =
        useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchProjects = async () => {
            try {
                setLoading(true);

                const response = await getProjects(
                    workspaceSlug,
                    page
                );

                if (isMounted) {
                    setProjects(response.data);
                    setMeta(response.meta);
                }
            } catch (error) {
                if (isMounted) {
                    toast.error(
                        error.response?.data?.message ??
                        "Failed to load projects."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchProjects();

        return () => {
            isMounted = false;
        };
    }, [workspaceSlug, page]);

    const handleDelete = async () => {
        if (!selectedProject) {
            return;
        }

        try {
            setDeleteLoading(true);
            setDeletingSlug(selectedProject.slug);

            const response = await deleteProject(
                workspaceSlug,
                selectedProject.slug
            );

            toast.success(
                response.message ??
                "Project deleted successfully."
            );

            const remainingCount =
                projects.length - 1;

            const newTotal = Math.max(
                0,
                (meta?.total ?? 0) - 1
            );

            const newLastPage = Math.max(
                1,
                Math.ceil(
                    newTotal / (meta?.per_page ?? 10)
                )
            );

            setProjects((current) =>
                current.filter(
                    (project) =>
                        project.id !==
                        selectedProject.id
                )
            );

            setMeta((current) => ({
                ...current,
                total: newTotal,
                last_page: newLastPage,
            }));

            setSelectedProject(null);

            if (
                remainingCount === 0 &&
                page > 1
            ) {
                setPage(newLastPage);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ??
                "Failed to delete project."
            );
        } finally {
            setDeleteLoading(false);
            setDeletingSlug(null);
        }
    };

    return (
        <>
            <DeleteProjectDialog
                open={!!selectedProject}
                project={selectedProject}
                loading={deleteLoading}
                onClose={() => setSelectedProject(null)}
                onConfirm={handleDelete}
            />

            <div className="space-y-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-4">
                        <Link
                            to="/workspaces"
                            className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 transition hover:text-violet-700"
                        >
                            <ArrowLeft size={18} />
                            Back to Workspaces
                        </Link>

                        <div>
                            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600">
                                <FolderKanban size={16} />
                                Workspace Projects
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                                Projects
                            </h1>

                            <p className="mt-2 text-gray-500">
                                Manage all projects inside this workspace.
                            </p>
                        </div>
                    </div>

                    <Link
                        to={`/workspaces/${workspaceSlug}/projects/create`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
                    >
                        <Plus size={18} />
                        New Project
                    </Link>
                </div>

                {loading ? (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <ProjectSkeleton key={index} />
                        ))}
                    </div>
                ) : projects.length === 0 ? (
                    <ProjectEmpty workspaceSlug={workspaceSlug} />
                ) : (
                    <>
                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {projects.map((project) => (
                                <div
                                    key={project.id}
                                    className={
                                        deletingSlug === project.slug
                                            ? "pointer-events-none opacity-50"
                                            : ""
                                    }
                                >
                                    <ProjectCard
                                        project={project}
                                        workspaceSlug={workspaceSlug}
                                        onDelete={setSelectedProject}
                                    />
                                </div>
                            ))}
                        </div>

                        {meta && meta.last_page > 1 && (
                            <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
                                <p className="text-sm text-gray-500">
                                    Page {meta.current_page} of {meta.last_page} ·{" "}
                                    {meta.total} projects
                                </p>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        disabled={page <= 1}
                                        onClick={() =>
                                            setPage((current) => current - 1)
                                        }
                                        className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Previous
                                    </button>

                                    <button
                                        type="button"
                                        disabled={page >= meta.last_page}
                                        onClick={() =>
                                            setPage((current) => current + 1)
                                        }
                                        className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    );
}
