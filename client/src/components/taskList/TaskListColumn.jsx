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
        <div className="flex h-full min-h-[500px] w-80 flex-shrink-0 flex-col rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="border-b border-gray-200 p-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                        <div className="mb-3 flex items-center gap-3">
                            <span
                                className="h-4 w-4 rounded-full border border-white shadow"
                                style={{
                                    backgroundColor:
                                        taskList.color || "#6366f1",
                                }}
                            />

                            <h2 className="truncate text-lg font-semibold text-gray-900">
                                {taskList.name}
                            </h2>

                            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                                #{taskList.position}
                            </span>
                        </div>

                        <p className="text-sm text-gray-500">
                            {tasksCount}{" "}
                            {tasksCount === 1 ? "Task" : "Tasks"}
                        </p>
                    </div>

                    <div className="flex items-center gap-1">
                        <Link
                            to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/${taskList.id}/edit`}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                            title="Edit Task List"
                        >
                            <Pencil size={18} />
                        </Link>

                        <button
                            type="button"
                            onClick={() => onDelete(taskList)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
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
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-violet-300 px-4 py-2.5 text-sm font-medium text-violet-600 transition hover:border-violet-400 hover:bg-violet-50"
                >
                    <Plus size={18} />
                    Add Task
                </button>
            </div>
        </div>
    );
}
