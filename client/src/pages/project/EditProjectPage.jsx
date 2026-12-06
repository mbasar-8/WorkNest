import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { toast } from "react-hot-toast";

import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import ProjectForm from "../../components/project/ProjectForm";
import ProjectSkeleton from "../../components/project/ProjectSkeleton";

import { getProject, updateProject } from "../../api/project";

export default function EditProjectPage() {
    const { workspaceSlug, projectSlug } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [loadedKey, setLoadedKey] = useState(null);
    const [loadError, setLoadError] = useState("");
    const [retryKey, setRetryKey] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const requestKey = `${workspaceSlug}:${projectSlug}:${retryKey}`;
    const loading = loadedKey !== requestKey;

    useEffect(() => {
        let isMounted = true;

        const fetchProject = async () => {
            try {
                setLoadError("");

                const response = await getProject(
                    workspaceSlug,
                    projectSlug
                );

                if (isMounted) {
                    setProject(response.data);
                }
            } catch (error) {
                if (isMounted) {
                    setProject(null);

                    const message =
                        error.response?.data?.message ??
                        "Failed to load project.";

                    setLoadError(message);
                    toast.error(message);
                }
            } finally {
                if (isMounted) {
                    setLoadedKey(requestKey);
                }
            }
        };

        fetchProject();

        return () => {
            isMounted = false;
        };
    }, [workspaceSlug, projectSlug, retryKey, requestKey]);

    const handleSubmit = async (data) => {
        try {
            setIsSubmitting(true);

            await updateProject(workspaceSlug, projectSlug, data);

            toast.success("Project updated successfully.");

            navigate(`/workspaces/${workspaceSlug}/projects`);
        } catch (error) {
            toast.error(
                error.response?.data?.message ??
                "Failed to update project."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="mx-auto max-w-3xl space-y-7">
            <Link
                to={`/workspaces/${workspaceSlug}/projects`}
                className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
            >
                <ArrowLeft size={17} />
                Back to Projects
            </Link>

            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Edit Project
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Update your project information and settings.
                </p>
            </div>

            {loading ? (
                <ProjectSkeleton />
            ) : loadError ? (
                <Card padding="lg">
                    <div className="flex flex-col items-center py-8 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <RefreshCw size={22} />
                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-gray-900">
                            Unable to load project
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            {loadError}
                        </p>

                        <Button
                            type="button"
                            variant="secondary"
                            fullWidth={false}
                            className="mt-5"
                            onClick={() =>
                                setRetryKey((current) => current + 1)
                            }
                        >
                            Try Again
                        </Button>
                    </div>
                </Card>
            ) : project ? (
                <Card padding="lg">
                    <div className="mb-6 border-b border-gray-100 pb-5">
                        <h2 className="text-base font-semibold text-gray-900">
                            Project Details
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Make changes to your project information.
                        </p>
                    </div>

                    <ProjectForm
                        initialData={project}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                    />
                </Card>
            ) : (
                <Card padding="lg">
                    <p className="py-8 text-center text-sm text-gray-500">
                        Project could not be loaded.
                    </p>
                </Card>
            )}
        </div>
    );
}
