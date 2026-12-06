import { BriefcaseBusiness, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function WorkspaceEmpty() {
    return (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center sm:py-16">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <BriefcaseBusiness size={29} />
            </div>

            <h2 className="mt-6 text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                No workspaces yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                Create your first workspace to organize projects, manage tasks,
                and bring your team's collaboration together in one place.
            </p>

            <Link
                to="/workspaces/create"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
                <Plus size={17} />
                Create Workspace
            </Link>
        </div>
    );
}
