import { FolderKanban, Plus } from "lucide-react";
import { Link } from "react-router-dom";

import Card from "../ui/Card";

export default function ProjectEmpty({ workspaceSlug }) {
    return (
        <Card padding="lg">
            <div className="flex flex-col items-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <FolderKanban size={27} />
                </div>

                <h2 className="mt-5 text-lg font-semibold text-gray-900">
                    No projects yet
                </h2>

                <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                    Create your first project to organize task lists, track
                    progress, and collaborate with your team.
                </p>

                <Link
                    to={`/workspaces/${workspaceSlug}/projects/create`}
                    className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                    <Plus size={17} />
                    Create Project
                </Link>
            </div>
        </Card>
    );
}
