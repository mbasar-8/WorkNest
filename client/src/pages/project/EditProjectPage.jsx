import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-hot-toast";

import Card from "../../components/ui/Card";
import ProjectForm from "../../components/project/ProjectForm";
import ProjectSkeleton from "../../components/project/ProjectSkeleton";

import { getProject, updateProject } from "../../api/project";

export default function EditProjectPage() {
    const { workspaceSlug, projectSlug } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchProject = async () => {
            try {
                setLoading(true);

                const response = await getProject(
                    workspaceSlug,
                    projectSlug
                );

                if (isMounted) {
                    setProject(response.data);
                }
            } catch (error) {
                if (isMounted) {
                    toast.error(
                        error.response?.data?.message ??
                        "Failed to load project."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchProject();

        return () => {
            isMounted = false;
        };
    }, [workspaceSlug, projectSlug]);

    const handleSubmit = async (data) => {
        try {
            setIsSubmitting(true);

            await updateProject(
                workspaceSlug,
                projectSlug,
                data
            );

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
        <div className="mx-auto max-w-3xl space-y-8">
            <Link
                to={`/workspaces/${workspaceSlug}/projects`}
                className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 transition hover:text-violet-700"
            >
                <ArrowLeft size={18} />
                Back to Projects
            </Link>

            <div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                    Edit Project
                </h1>

                <p className="mt-2 text-gray-500">
                    Update your project information.
                </p>
            </div>

            {loading ? (
                <ProjectSkeleton />
            ) : project ? (
                <Card>
                    <ProjectForm
                        initialData={project}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                    />
                </Card>
            ) : (
                <Card>
                    <p className="text-center text-sm text-gray-500">
                        Project could not be loaded.
                    </p>
                </Card>
            )}
        </div>
    );
}
