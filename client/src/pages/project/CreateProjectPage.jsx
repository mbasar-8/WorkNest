import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-hot-toast";

import Card from "../../components/ui/Card";
import ProjectForm from "../../components/project/ProjectForm";
import { createProject } from "../../api/project";

export default function CreateProjectPage() {
    const { workspaceSlug } = useParams();
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (data) => {
        try {
            setIsSubmitting(true);

            await createProject(workspaceSlug, data);

            toast.success("Project created successfully.");

            navigate(`/workspaces/${workspaceSlug}/projects`);
        } catch (error) {
            toast.error(
                error.response?.data?.message ??
                "Failed to create project."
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
                    Create Project
                </h1>

                <p className="mt-2 text-gray-500">
                    Create a new project inside this workspace.
                </p>
            </div>

            <Card>
                <ProjectForm
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                />
            </Card>
        </div>
    );
}
