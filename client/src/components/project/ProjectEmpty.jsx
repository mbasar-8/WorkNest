import { FolderKanban, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectEmpty({ workspaceSlug }) {
    return (
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50">
                <FolderKanban size={28} className="text-indigo-600" />
            </div>

            <h3 className="mb-2 text-lg font-semibold text-gray-900">
                No projects yet
            </h3>

            <p className="mx-auto mb-6 max-w-sm text-sm text-gray-500">
                Get started by creating your first project in this workspace.
            </p>

            <Link
                to={`/workspaces/${workspaceSlug}/projects/create`}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
                <Plus size={18} />
                Create Project
            </Link>
        </div>
    );
}
