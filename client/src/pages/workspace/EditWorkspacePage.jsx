import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

import WorkspaceForm from "../../components/workspace/WorkspaceForm";
import {
    getWorkspace,
    updateWorkspace,
} from "../../api/workspace";

export default function EditWorkspacePage() {
    const { slug } = useParams();

    const navigate = useNavigate();

    const [workspace, setWorkspace] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWorkspace = async () => {
            try {
                const response = await getWorkspace(slug);

                setWorkspace(response.data);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ??
                        "Failed to load workspace."
                );

                navigate("/workspaces");
            } finally {
                setLoading(false);
            }
        };

        fetchWorkspace();
    }, [slug, navigate]);

    const handleSubmit = async (data) => {
        try {
            const response = await updateWorkspace(slug, data);

            toast.success(response.message);

            navigate("/workspaces");
        } catch (error) {
            toast.error(
                error.response?.data?.message ??
                    "Failed to update workspace."
            );
        }
    };

    if (loading) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Edit Workspace
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Update your workspace information.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-8">
                    <p className="text-gray-500">
                        Loading workspace...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Edit Workspace
                </h1>

                <p className="mt-2 text-gray-500">
                    Update your workspace information.
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-8">
                <WorkspaceForm
                    mode="edit"
                    initialData={workspace}
                    onSubmit={handleSubmit}
                />
            </div>
        </div>
    );
}
