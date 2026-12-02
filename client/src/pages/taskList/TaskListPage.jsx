import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Plus } from "lucide-react";

import {
    getTaskLists,
    deleteTaskList,
} from "../../api/taskList";

import TaskListCard from "../../components/taskList/TaskListCard";
import TaskListSkeleton from "../../components/taskList/TaskListSkeleton";
import TaskListEmpty from "../../components/taskList/TaskListEmpty";

export default function TaskListListPage() {
    const { workspaceSlug, projectSlug } = useParams();

    const [taskLists, setTaskLists] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);

    const [meta, setMeta] = useState({
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
    });

    const fetchTaskLists = async (page = 1) => {
        setLoading(true);

        try {
            const response = await getTaskLists(
                workspaceSlug,
                projectSlug,
                page
            );

            setTaskLists(response.data);
            setMeta(response.meta);
            setCurrentPage(page);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load task lists."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTaskLists(currentPage);
    }, [workspaceSlug, projectSlug]);

    const handleDelete = async (taskList) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${taskList.name}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteTaskList(
                workspaceSlug,
                projectSlug,
                taskList.id
            );

            toast.success(
                "Task list deleted successfully."
            );

            fetchTaskLists(currentPage);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete task list."
            );
        }
    };

        return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Task Lists
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Organize your project with task lists.
                    </p>
                </div>

                <Link
                    to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/create`}
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    Create Task List
                </Link>
            </div>

            {loading ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <TaskListSkeleton key={index} />
                    ))}
                </div>
            ) : taskLists.length === 0 ? (
                <TaskListEmpty
                    workspaceSlug={workspaceSlug}
                    projectSlug={projectSlug}
                />
            ) : (
                <>
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {taskLists.map((taskList) => (
                            <TaskListCard
                                key={taskList.id}
                                workspaceSlug={workspaceSlug}
                                projectSlug={projectSlug}
                                taskList={taskList}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>

                    {meta.last_page > 1 && (
                        <div className="flex items-center justify-center gap-2 pt-4">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    fetchTaskLists(currentPage - 1)
                                }
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Previous
                            </button>

                            <span className="text-sm text-gray-600">
                                Page {meta.current_page} of {meta.last_page}
                            </span>

                            <button
                                type="button"
                                disabled={
                                    currentPage === meta.last_page
                                }
                                onClick={() =>
                                    fetchTaskLists(currentPage + 1)
                                }
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
