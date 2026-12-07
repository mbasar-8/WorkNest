import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ListTodo, RefreshCw } from "lucide-react";
import { toast } from "react-hot-toast";

import Card from "../../components/ui/Card";
import TaskListForm from "../../components/taskList/TaskListForm";
import { getTaskList, updateTaskList } from "../../api/taskList";

export default function EditTaskListPage() {
    const { workspaceSlug, projectSlug, taskListId } = useParams();
    const navigate = useNavigate();

    const [taskList, setTaskList] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [retryKey, setRetryKey] = useState(0);

    const requestIdRef = useRef(0);

    const taskListsPath = `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`;

    useEffect(() => {
        let cancelled = false;
        const requestId = ++requestIdRef.current;

        const fetchTaskList = async () => {
            setLoading(true);
            setLoadError("");
            setTaskList(null);

            try {
                const response = await getTaskList(
                    workspaceSlug,
                    projectSlug,
                    taskListId
                );

                if (cancelled || requestId !== requestIdRef.current) {
                    return;
                }

                setTaskList(response.data ?? response);
            } catch (error) {
                if (cancelled || requestId !== requestIdRef.current) {
                    return;
                }

                setLoadError(
                    error.response?.data?.message ||
                    "Failed to load task list."
                );
            } finally {
                if (!cancelled && requestId === requestIdRef.current) {
                    setLoading(false);
                }
            }
        };

        fetchTaskList();

        return () => {
            cancelled = true;
        };
    }, [workspaceSlug, projectSlug, taskListId, retryKey]);

    const handleSubmit = async (formData) => {
        setIsSubmitting(true);

        try {
            await updateTaskList(
                workspaceSlug,
                projectSlug,
                taskListId,
                formData
            );

            toast.success("Task list updated successfully.");
            navigate(taskListsPath);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to update task list."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="mx-auto w-full max-w-3xl space-y-6">
                <div className="space-y-3">
                    <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
                    <div className="h-8 w-56 animate-pulse rounded bg-gray-200" />
                </div>

                <Card padding="lg">
                    <div className="space-y-5">
                        <div className="h-10 animate-pulse rounded-lg bg-gray-100" />
                        <div className="h-10 animate-pulse rounded-lg bg-gray-100" />
                        <div className="h-10 animate-pulse rounded-lg bg-gray-100" />
                        <div className="flex justify-end">
                            <div className="h-10 w-28 animate-pulse rounded-lg bg-gray-100" />
                        </div>
                    </div>
                </Card>
            </div>
        );
    }

    if (loadError || !taskList) {
        return (
            <div className="mx-auto w-full max-w-3xl space-y-6">
                <Link
                    to={taskListsPath}
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
                >
                    <ArrowLeft size={17} />
                    Back to Task Lists
                </Link>

                <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
                    <h2 className="font-semibold text-red-900">
                        Unable to load task list
                    </h2>

                    <p className="mt-1 text-sm text-red-700">
                        {loadError || "The requested task list could not be found."}
                    </p>

                    <button
                        type="button"
                        onClick={() => setRetryKey((key) => key + 1)}
                        className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-3xl space-y-6">
            <div className="space-y-4">
                <Link
                    to={taskListsPath}
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
                >
                    <ArrowLeft size={17} />
                    Back to Task Lists
                </Link>

                <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <ListTodo size={22} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Edit Task List
                        </h1>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                            Update the name, position, or appearance of this task list.
                        </p>
                    </div>
                </div>
            </div>

            <Card padding="lg">
                <TaskListForm
                    initialData={taskList}
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                />
            </Card>
        </div>
    );
}
