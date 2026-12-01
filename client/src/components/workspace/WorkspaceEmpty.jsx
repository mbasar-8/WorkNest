import { BriefcaseBusiness } from "lucide-react";

export default function WorkspaceEmpty() {
    return (
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100">
                <BriefcaseBusiness
                    size={32}
                    className="text-indigo-600"
                />
            </div>

            <h2 className="mt-6 text-xl font-semibold text-gray-900">
                No workspaces found
            </h2>

            <p className="mt-2 text-gray-500">
                Create your first workspace to start managing your projects.
            </p>

            <button className="mt-6 rounded-lg bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700">
                + Create Workspace
            </button>
        </div>
    );
}
