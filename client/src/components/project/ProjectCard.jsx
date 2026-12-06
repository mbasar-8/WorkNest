import {
    CalendarDays,
    FolderOpen,
    Pencil,
    Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

import Card from "../ui/Card";
import Button from "../ui/Button";

function formatDate(date) {
    if (!date) {
        return null;
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return null;
    }

    return parsedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export default function ProjectCard({
    project,
    workspaceSlug,
    onDelete,
}) {
    const startDate = formatDate(project.start_date);
    const dueDate = formatDate(project.due_date);

    const isActive = project.status === "active";

    return (
        <Card
            padding="lg"
            shadow="sm"
            variant="default"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <span
                        className="h-11 w-1.5 shrink-0 rounded-full"
                        style={{
                            backgroundColor: project.color || "#6366f1",
                        }}
                        aria-hidden="true"
                    />

                    <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold text-gray-900">
                            {project.name}
                        </h2>

                        <p className="mt-1 truncate text-xs text-gray-500">
                            {project.slug}
                        </p>
                    </div>
                </div>

                <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                >
                    {project.status}
                </span>
            </div>

            <p className="mt-5 min-h-[4.5rem] text-sm leading-6 text-gray-600">
                {project.description || "No description provided."}
            </p>

            {(startDate || dueDate) && (
                <div className="mt-5 space-y-2 rounded-xl bg-gray-50 p-3">
                    {startDate && (
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                            <CalendarDays size={15} className="text-gray-400" />
                            <span>
                                <span className="font-medium text-gray-700">
                                    Starts:
                                </span>{" "}
                                {startDate}
                            </span>
                        </div>
                    )}

                    {dueDate && (
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                            <CalendarDays size={15} className="text-gray-400" />
                            <span>
                                <span className="font-medium text-gray-700">
                                    Due:
                                </span>{" "}
                                {dueDate}
                            </span>
                        </div>
                    )}
                </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-5">
                <Link
                    to={`/workspaces/${workspaceSlug}/projects/${project.slug}/task-lists`}
                    className="inline-flex min-h-9 flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                    <FolderOpen size={15} />
                    Task Lists
                </Link>

                <Link
                    to={`/workspaces/${workspaceSlug}/projects/${project.slug}/edit`}
                    aria-label={`Edit ${project.name}`}
                    className="inline-flex min-h-9 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                    <Pencil size={15} />
                    Edit
                </Link>

                <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    fullWidth={false}
                    onClick={() => onDelete(project)}
                    aria-label={`Delete ${project.name}`}
                >
                    <Trash2 size={15} />
                    Delete
                </Button>
            </div>
        </Card>
    );
}
