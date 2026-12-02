import { Link } from "react-router-dom";
import { ListTodo } from "lucide-react";

export default function TaskListEmpty({
    workspaceSlug,
    projectSlug,
}) {
    return (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
                <ListTodo
                    size={30}
                    className="text-indigo-600"
                />
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
                No Task Lists Found
            </h2>

            <p className="mt-2 text-gray-500">
                Create your first task list to organize your project.
            </p>

            <Link
                to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/create`}
                className="mt-6 inline-flex rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
                Create Task List
            </Link>
        </div>
    );
}
