import { Link } from "react-router-dom";
import { ListTodo, Plus } from "lucide-react";

export default function TaskListEmpty({
    workspaceSlug,
    projectSlug,
}) {
    return (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100">
                <ListTodo
                    size={30}
                    className="text-violet-600"
                />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
                No Task Lists Yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                This project doesn't have any task lists yet.
                Create your first task list to start organizing
                tasks and planning your work.
            </p>

            <Link
                to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/create`}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
            >
                <Plus size={18} />
                Create Task List
            </Link>
        </div>
    );
}
