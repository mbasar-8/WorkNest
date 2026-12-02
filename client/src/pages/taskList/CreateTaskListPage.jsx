import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

import TaskListForm from "../../components/taskList/TaskListForm";
import { createTaskList } from "../../api/taskList";

export default function CreateTaskListPage() {
    const { workspaceSlug, projectSlug } = useParams();

    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (data) => {
        setIsSubmitting(true);

        try {
            await createTaskList(
                workspaceSlug,
                projectSlug,
                data
            );

            toast.success("Task list created successfully.");

            navigate(
                `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`
            );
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
        <div className="mx-auto max-w-2xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    Create Task List
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Create a new task list for this project.
                </p>
            </div>

            <TaskListForm
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
