import {
    CalendarDays,
    FolderOpen,
    Pencil,
    Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectCard({
    project,
    workspaceSlug,
    onDelete,
}) {
    const formatDate = (date) => {
        if (!date) {
            return null;
        }

        return new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-start justify-between">
                <div className="flex min-w-0 items-center gap-3">
                    <div
                        className="h-12 w-2 shrink-0 rounded-full"
                        style={{
                            backgroundColor:
                                project.color ?? "#8b5cf6",
                        }}
                    />

                    <div className="min-w-0">
                        <h2 className="truncate text-xl font-semibold text-gray-900">
                            {project.name}
                        </h2>

                        <p className="mt-1 truncate text-sm text-gray-500">
                            {project.slug}
                        </p>
                    </div>
                </div>

                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${project.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                >
                    {project.status}
                </span>
            </div>

            <p className="mt-5 min-h-12 text-sm leading-6 text-gray-600">
                {project.description ||
                    "No description provided."}
            </p>

            <div className="mt-6 space-y-2 text-sm text-gray-500">
                {project.start_date && (
                    <div className="flex items-center gap-2">
                        <CalendarDays size={16} />

                        <span>
                            Start: {formatDate(project.start_date)}
                        </span>
                    </div>
                )}

                {project.due_date && (
                    <div className="flex items-center gap-2">
                        <CalendarDays size={16} />

                        <span>
                            Due: {formatDate(project.due_date)}
                        </span>
                    </div>
                )}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-gray-100 pt-5">
                <Link
                    to={`/workspaces/${workspaceSlug}/projects/${project.slug}/task-lists`}
                    className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
                >
                    <FolderOpen size={16} />
                    Task Lists
                </Link>

                <Link
                    to={`/workspaces/${workspaceSlug}/projects/${project.slug}/edit`}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                >
                    <Pencil size={16} />
                    Edit
                </Link>

                <button
                    type="button"
                    onClick={() => onDelete(project)}
                    className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                    <Trash2 size={16} />
                    Delete
                </button>
            </div>
        </div>
    );
}
