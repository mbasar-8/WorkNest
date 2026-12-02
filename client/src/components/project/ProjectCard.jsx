import { Link } from "react-router-dom";
import {
    Pencil,
    Trash2,
    CalendarDays,
    ListTodo,
} from "lucide-react";

export default function ProjectCard({
    project,
    workspaceSlug,
    onDelete,
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="mb-4 flex items-start justify-between">
                <div className="flex min-w-0 items-center gap-3">
                    <div
                        className="h-10 w-2 shrink-0 rounded-full"
                        style={{
                            backgroundColor: project.color || "#6366f1",
                        }}
                    />

                    <div className="min-w-0">
                        <h3 className="truncate text-lg font-semibold text-gray-900">
                            {project.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                            {project.slug}
                        </p>
                    </div>
                </div>

                <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                        project.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                    }`}
                >
                    {project.status}
                </span>
            </div>

            <p className="mb-4 min-h-10 text-sm text-gray-600">
                {project.description || "No description provided."}
            </p>

            <div className="mb-5 space-y-2 text-sm text-gray-500">
                {project.start_date && (
                    <div className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        <span>
                            Start: {project.start_date}
                        </span>
                    </div>
                )}

                {project.due_date && (
                    <div className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        <span>
                            Due: {project.due_date}
                        </span>
                    </div>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-gray-100 pt-4">
                <Link
                    to={`/workspaces/${workspaceSlug}/projects/${project.slug}/task-lists`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                    <ListTodo size={15} />
                    Task Lists
                </Link>

                <Link
                    to={`/workspaces/${workspaceSlug}/projects/${project.slug}/edit`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                    <Pencil size={15} />
                    Edit
                </Link>

                <button
                    type="button"
                    onClick={() => onDelete(project.slug)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                    <Trash2 size={15} />
                    Delete
                </button>
            </div>
        </div>
    );
}
