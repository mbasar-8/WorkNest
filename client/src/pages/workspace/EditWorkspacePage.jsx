import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";
import toast from "react-hot-toast";

import Card from "../../components/ui/Card";
import WorkspaceForm from "../../components/workspace/WorkspaceForm";
import WorkspaceSkeleton from "../../components/workspace/WorkspaceSkeleton";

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
        let isMounted = true;

        const fetchWorkspace = async () => {
            try {
                const response = await getWorkspace(slug);

                if (isMounted) {
                    setWorkspace(response.data);
                }
            } catch (error) {
                if (!isMounted) return;

                toast.error(
                    error.response?.data?.message ??
                    "Failed to load workspace."
                );

                navigate("/workspaces", { replace: true });
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchWorkspace();

        return () => {
            isMounted = false;
        };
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
            <div className="mx-auto max-w-3xl space-y-6">
                <div>
                    <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
                    <div className="mt-5 h-8 w-56 animate-pulse rounded bg-gray-200" />
                    <div className="mt-3 h-4 w-72 max-w-full animate-pulse rounded bg-gray-200" />
                </div>

                <WorkspaceSkeleton />
            </div>
        );
    }

    if (!workspace) {
        return null;
    }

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
                        <Pencil size={20} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Edit Workspace
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Update the details and information of your workspace.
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
                        Changes will be saved to this workspace.
                    </p>
                </div>

                <WorkspaceForm
                    mode="edit"
                    initialData={workspace}
                    onSubmit={handleSubmit}
                />
            </Card>
        </div>
    );
}
