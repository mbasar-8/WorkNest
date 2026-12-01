import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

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
        const message =
            error.response?.data?.message ??
            "Failed to create workspace.";

        toast.error(message);
    }
};
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Create Workspace
                </h1>

                <p className="mt-2 text-gray-500">
                    Create a new workspace for your team.
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-8">
    <WorkspaceForm
        mode="create"
        onSubmit={handleSubmit}
    />
</div>
        </div>
    );
}
