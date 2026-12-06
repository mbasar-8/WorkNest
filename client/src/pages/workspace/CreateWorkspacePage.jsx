import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import toast from "react-hot-toast";

import Card from "../../components/ui/Card";
import WorkspaceForm from "../../components/workspace/WorkspaceForm";
import { createWorkspace } from "../../api/workspace";

export default function CreateWorkspacePage() {
    const navigate = useNavigate();

    const handleSubmit = async (data) => {
        try {
            const response = await createWorkspace(data);

            toast.success(response.message);

            navigate("/workspaces");
        } catch (error) {
            toast.error(
                error.response?.data?.message ??
                "Failed to create workspace."
            );
        }
    };

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <div>
                <Link
                    to="/workspaces"
                    className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-indigo-600"
                >
                    <ArrowLeft size={16} />
                    Back to Workspaces
                </Link>

                <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <Plus size={21} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Create Workspace
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Set up a dedicated space to organize your projects
                            and collaborate with your team.
                        </p>
                    </div>
                </div>
            </div>

            <Card padding="lg" shadow="sm">
                <div className="mb-6 border-b border-gray-100 pb-5">
                    <h2 className="text-base font-semibold text-gray-900">
                        Workspace details
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Enter the basic information for your new workspace.
                    </p>
                </div>

                <WorkspaceForm
                    mode="create"
                    onSubmit={handleSubmit}
                />
            </Card>
        </div>
    );
}
