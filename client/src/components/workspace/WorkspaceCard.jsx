import {
    CalendarDays,
    FolderOpen,
    Pencil,
    Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function WorkspaceCard({
    workspace,
    onDelete,
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
            <div>
                <h2 className="text-xl font-semibold text-gray-900">
                    {workspace.name}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    {workspace.slug}
                </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
                <CalendarDays size={16} />

                <span>
                    {new Date(
                        workspace.created_at
                    ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                    })}
                </span>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2">
                <Link
                    to={`/workspaces/${workspace.slug}/projects`}
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                    <FolderOpen size={16} />
                    Open Workspace
                </Link>

                <Link
                    to={`/workspaces/${workspace.slug}/edit`}
                    className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition hover:bg-gray-100"
                >
                    <Pencil size={16} />
                    Edit
                </Link>

                <button
                    type="button"
                    onClick={() => onDelete(workspace)}
                    className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 transition hover:bg-red-50"
                >
                    <Trash2 size={16} />
                    Delete
                </button>
            </div>
        </div>
    );
}
