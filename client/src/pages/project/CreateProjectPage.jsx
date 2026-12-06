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
                    Create Project
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Set up a new project and start organizing your team's work.
                </p>
            </div>

            <Card padding="lg">
                <div className="mb-6 border-b border-gray-100 pb-5">
                    <h2 className="text-base font-semibold text-gray-900">
                        Project Details
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add the basic information for your project.
                    </p>
                </div>

                <ProjectForm
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                />
            </Card>
        </div>
    );
}
