import { BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

export default function WorkspaceEmpty() {
    return (
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100">
                <BriefcaseBusiness
                    size={32}
                    className="text-violet-600"
                />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
                No workspaces yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                Create your first workspace to organize projects, manage tasks,
                and collaborate with your team in one place.
            </p>

            <Link
                to="/workspaces/create"
                className="mt-8 inline-flex items-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition duration-200 hover:bg-violet-700"
            >
                Create Workspace
            </Link>
        </div>
    );
}
