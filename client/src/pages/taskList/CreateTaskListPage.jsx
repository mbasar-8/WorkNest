import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ListPlus } from "lucide-react";
import { toast } from "react-hot-toast";

import Card from "../../components/ui/Card";
import TaskListForm from "../../components/taskList/TaskListForm";
import { createTaskList } from "../../api/taskList";

export default function CreateTaskListPage() {
    const { workspaceSlug, projectSlug } = useParams();
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const taskListsPath = `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`;

    const handleSubmit = async (formData) => {
        setIsSubmitting(true);

        try {
            await createTaskList(workspaceSlug, projectSlug, formData);

            toast.success("Task list created successfully.");
            navigate(taskListsPath);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to create task list."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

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
                        <ListPlus size={22} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Create Task List
                        </h1>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                            Create a new list to organize tasks in your project.
                        </p>
                    </div>
                </div>
            </div>

            <Card padding="lg">
                <TaskListForm
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                />
            </Card>
        </div>
    );
}
