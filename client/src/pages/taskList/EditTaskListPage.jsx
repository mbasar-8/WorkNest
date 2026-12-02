import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

import TaskListForm from "../../components/taskList/TaskListForm";
import {
    getTaskList,
    updateTaskList,
} from "../../api/taskList";

export default function EditTaskListPage() {
    const {
        workspaceSlug,
        projectSlug,
        taskListId,
    } = useParams();

    const navigate = useNavigate();

    const [taskList, setTaskList] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchTaskList = async () => {
            try {
                const response = await getTaskList(
                    workspaceSlug,
                    projectSlug,
                    taskListId
                );

                setTaskList(response.data);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to load task list."
                );

                navigate(
                    `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTaskList();
    }, [
        workspaceSlug,
        projectSlug,
        taskListId,
        navigate,
    ]);

    const handleSubmit = async (data) => {
        setIsSubmitting(true);

        try {
            await updateTaskList(
                workspaceSlug,
                projectSlug,
                taskListId,
                data
            );

            toast.success("Task list updated successfully.");

            navigate(
                `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`
            );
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
            <p className="text-gray-500">
                Loading task list...
            </p>
        );
    }

    return (
        <div className="mx-auto max-w-2xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    Edit Task List
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Update your task list.
                </p>
            </div>

            <TaskListForm
                initialData={taskList}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
