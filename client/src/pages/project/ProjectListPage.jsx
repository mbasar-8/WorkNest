import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Plus,
    FolderKanban,
    ArrowLeft,
    RefreshCw,
} from "lucide-react";
import { toast } from "react-hot-toast";

import {
    getProjects,
    deleteProject,
} from "../../api/project";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import ProjectCard from "../../components/project/ProjectCard";
import ProjectEmpty from "../../components/project/ProjectEmpty";
import ProjectSkeleton from "../../components/project/ProjectSkeleton";
import DeleteProjectDialog from "../../components/project/DeleteProjectDialog";

export default function ProjectListPage() {
    const { workspaceSlug } = useParams();

    const [projects, setProjects] = useState([]);
    const [meta, setMeta] = useState(null);
    const [page, setPage] = useState(1);

    const [loadedKey, setLoadedKey] = useState(null);
    const [error, setError] = useState("");
    const [retryKey, setRetryKey] = useState(0);

    const [selectedProject, setSelectedProject] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [deletingSlug, setDeletingSlug] = useState(null);

    const requestKey = `${workspaceSlug}:${page}:${retryKey}`;
    const loading = loadedKey !== requestKey;

    useEffect(() => {
        let isMounted = true;

        const fetchProjects = async () => {
            try {
                setError("");

                const response = await getProjects(workspaceSlug, page);

                if (isMounted) {
                    setProjects(response.data ?? []);
                    setMeta(response.meta ?? null);
                }
            } catch (err) {
                if (isMounted) {
                    const message =
                        err.response?.data?.message ??
                        "Failed to load projects.";

                    setError(message);
                    toast.error(message);
                }
            } finally {
                if (isMounted) {
                    setLoadedKey(requestKey);
                }
            }
        };

        fetchProjects();

        return () => {
            isMounted = false;
        };
    }, [workspaceSlug, page, retryKey, requestKey]);

    const handleDelete = async () => {
        if (!selectedProject || deleteLoading) {
            return;
        }

        const projectToDelete = selectedProject;

        try {
            setDeleteLoading(true);
            setDeletingSlug(projectToDelete.slug);

            const response = await deleteProject(
                workspaceSlug,
                projectToDelete.slug
            );

            toast.success(
                response.message ?? "Project deleted successfully."
            );

            const remainingCount = projects.length - 1;
            const newTotal = Math.max(0, (meta?.total ?? 0) - 1);

            const perPage = meta?.per_page ?? 10;
            const newLastPage = Math.max(
                1,
                Math.ceil(newTotal / perPage)
            );

            setProjects((current) =>
                current.filter(
                    (project) => project.id !== projectToDelete.id
                )
            );

            setMeta((current) => (
                current
                    ? {
                        ...current,
                        total: newTotal,
                        last_page: newLastPage,
                    }
                    : current
            ));

            setSelectedProject(null);

            if (remainingCount === 0 && page > newLastPage) {
                setPage(newLastPage);
            }
        } catch (err) {
            toast.error(
                err.response?.data?.message ??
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
                open={Boolean(selectedProject)}
                project={selectedProject}
                loading={deleteLoading}
                onClose={() => {
                    if (!deleteLoading) {
                        setSelectedProject(null);
                    }
                }}
                onConfirm={handleDelete}
            />

            <div className="space-y-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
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
                                Workspace Projects
                            </div>

                            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                                Projects
                            </h1>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Manage and organize projects inside this workspace.
                            </p>
                        </div>
                    </div>

                    <Link
                        to={`/workspaces/${workspaceSlug}/projects/create`}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                    >
                        <Plus size={17} />
                        New Project
                    </Link>
                </div>

                {loading ? (
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <ProjectSkeleton key={index} />
                        ))}
                    </div>
                ) : error ? (
                    <Card padding="lg">
                        <div className="flex flex-col items-center py-8 text-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                                <RefreshCw size={22} />
                            </div>

                            <h2 className="mt-4 text-lg font-semibold text-gray-900">
                                Unable to load projects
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
                                    setLoadedKey(null);
                                    setRetryKey((current) => current + 1);
                                }}
                            >
                                Try Again
                            </Button>
                        </div>
                    </Card>
                ) : projects.length === 0 ? (
                    <ProjectEmpty workspaceSlug={workspaceSlug} />
                ) : (
                    <>
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
                            <div className="flex flex-col gap-4 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-gray-500">
                                    Page{" "}
                                    <span className="font-medium text-gray-900">
                                        {meta.current_page}
                                    </span>{" "}
                                    of{" "}
                                    <span className="font-medium text-gray-900">
                                        {meta.last_page}
                                    </span>
                                    <span className="mx-2 text-gray-300">·</span>
                                    {meta.total} projects
                                </p>

                                <div className="flex gap-2">
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="sm"
                                        fullWidth={false}
                                        disabled={page <= 1}
                                        onClick={() =>
                                            setPage((current) => current - 1)
                                        }
                                    >
                                        Previous
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="sm"
                                        fullWidth={false}
                                        disabled={page >= meta.last_page}
                                        onClick={() =>
                                            setPage((current) => current + 1)
                                        }
                                    >
                                        Next
                                    </Button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    );
}
