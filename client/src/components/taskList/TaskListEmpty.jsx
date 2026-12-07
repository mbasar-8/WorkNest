import { Link } from "react-router-dom";
import { ListTodo, Plus } from "lucide-react";

export default function TaskListEmpty({
    workspaceSlug,
    projectSlug,
}) {
    return (
        <div className="rounded-2xl border border-dashed border-border-strong bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50">
                <ListTodo
                    size={30}
                    className="text-brand-600"
                    aria-hidden="true"
                />
            </div>

            <h2 className="mt-6 text-xl font-bold text-text-primary">
                No Task Lists Yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-text-secondary">
                This project doesn't have any task lists yet. Create your
                first task list to organize tasks and plan your work.
            </p>

            <Link
                to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/create`}
                className="
                    mt-7 inline-flex items-center justify-center gap-2
                    rounded-lg bg-brand-600 px-5 py-2.5
                    text-sm font-semibold text-white shadow-sm
                    transition-colors duration-200
                    hover:bg-brand-700
                    focus-visible:outline-none focus-visible:ring-2
                    focus-visible:ring-brand-500 focus-visible:ring-offset-2
                "
            >
                <Plus size={18} aria-hidden="true" />
                Create Task List
            </Link>
        </div>
    );
}
