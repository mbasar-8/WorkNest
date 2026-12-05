import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function TaskListColumn({
    workspaceSlug,
    projectSlug,
    taskList,
    tasksCount = 0,
    children,
    onDelete,
    onAddTask,
}) {
    return (
        <div className="flex h-full min-h-[500px] w-full flex-col rounded-2xl border border-gray-200 bg-gray-50">
            <div className="border-b border-gray-200 p-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3">
                            <span
                                className="h-4 w-4 rounded-full border border-white shadow"
                                style={{
                                    backgroundColor:
                                        taskList.color || "#6366F1",
                                }}
                            />

                            <h2 className="truncate text-lg font-semibold text-gray-900">
                                {taskList.position}. {taskList.name}
                            </h2>
                        </div>

                        <p className="mt-2 text-sm text-gray-500">
                            {tasksCount} Tasks
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/${taskList.id}/edit`}
                            className="rounded-lg p-2 text-indigo-600 transition hover:bg-indigo-100"
                            title="Edit Task List"
                        >
                            <Pencil size={18} />
                        </Link>

                        <button
                            type="button"
                            onClick={() => onDelete(taskList)}
                            className="rounded-lg p-2 text-red-600 transition hover:bg-red-100"
                            title="Delete Task List"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {children}
            </div>

            <div className="border-t border-gray-200 p-4">
                <button
                    type="button"
                    onClick={() => onAddTask(taskList)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-indigo-300 px-4 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
                >
                    <Plus size={18} />
                    Add Task
                </button>
            </div>
        </div>
    );
}
