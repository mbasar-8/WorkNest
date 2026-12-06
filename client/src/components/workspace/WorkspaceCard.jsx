import {
    CalendarDays,
    FolderOpen,
    Pencil,
    Trash2,
    BriefcaseBusiness,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function WorkspaceCard({
    workspace,
    onDelete,
}) {
    const createdDate = workspace.created_at
        ? new Date(workspace.created_at)
        : null;

    const formattedDate =
        createdDate && !Number.isNaN(createdDate.getTime())
            ? createdDate.toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
            })
            : "Date unavailable";

    return (
        <article className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md sm:p-6">
            <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
                    <BriefcaseBusiness size={21} />
                </div>

                <div className="min-w-0 flex-1">
                    <h2 className="truncate text-lg font-semibold text-gray-900">
                        {workspace.name}
                    </h2>

                    <p className="mt-1 truncate text-xs text-gray-400">
                        {workspace.slug}
                    </p>
                </div>
            </div>

            <p className="mt-5 min-h-12 text-sm leading-6 text-gray-500">
                {workspace.description?.trim()
                    ? workspace.description
                    : "No description has been added to this workspace."}
            </p>

            <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-500">
                <CalendarDays size={15} className="shrink-0 text-gray-400" />

                <span>
                    Created {formattedDate}
                </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Link
                    to={`/workspaces/${workspace.slug}/projects`}
                    className="col-span-1 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:col-span-2"
                >
                    <FolderOpen size={16} />
                    Open Workspace
                </Link>

                <Link
                    to={`/workspaces/${workspace.slug}/edit`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                    <Pencil size={15} />
                    Edit
                </Link>

                <button
                    type="button"
                    onClick={() => onDelete(workspace)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    aria-label={`Delete ${workspace.name}`}
                >
                    <Trash2 size={15} />
                    Delete
                </button>
            </div>
        </article>
    );
}
