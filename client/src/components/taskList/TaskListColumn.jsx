import { Link } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";

import Button from "../ui/Button";

export default function TaskListColumn({
    workspaceSlug,
    projectSlug,
    taskList,
    tasksCount = 0,
    onDelete,
    onAddTask,
    children,
}) {
    const editPath = `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/${taskList.id}/edit`;

    const listColor = taskList.color || "#6366F1";

    const position = Number(taskList.position);
    const positionLabel =
        Number.isInteger(position) && position > 0
            ? String(position).padStart(2, "0")
            : null;

    return (
        <section className="flex min-h-[500px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gray-50/80 shadow-sm">
            <header className="border-b border-gray-200 bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                        <span
                            className="mt-1.5 h-3 w-3 shrink-0 rounded-full ring-4 ring-gray-100"
                            style={{ backgroundColor: listColor }}
                        />

                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                {positionLabel && (
                                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-indigo-50 px-1.5 text-[11px] font-semibold tabular-nums text-indigo-700">
                                        {positionLabel}
                                    </span>
                                )}

                                <h2 className="break-words text-sm font-semibold leading-6 text-gray-900">
                                    {taskList.name}
                                </h2>
                            </div>

                            <p className="mt-1 text-xs text-gray-500">
                                {tasksCount}{" "}
                                {tasksCount === 1 ? "task" : "tasks"}
                            </p>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                        <Link
                            to={editPath}
                            aria-label={`Edit ${taskList.name}`}
                            title="Edit task list"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <Pencil size={16} />
                        </Link>

                        <button
                            type="button"
                            onClick={() => onDelete?.(taskList)}
                            aria-label={`Delete ${taskList.name}`}
                            title="Delete task list"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            </header>

            <div className="flex-1 space-y-3 p-3">
                {children}
            </div>

            <footer className="border-t border-gray-200 p-3">
                <Button
                    type="button"
                    variant="ghost"
                    fullWidth
                    onClick={() => onAddTask?.(taskList)}
                    className="justify-center border border-dashed border-gray-300 text-gray-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                >
                    <Plus size={17} />
                    Add Task
                </Button>
            </footer>
        </section>
    );
}
