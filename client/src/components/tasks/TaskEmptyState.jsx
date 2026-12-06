import { ClipboardList, Plus } from "lucide-react";

export default function TaskEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-violet-50/40 px-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-100">
                <ClipboardList
                    size={30}
                    className="text-violet-600"
                />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-gray-900">
                No Tasks Yet
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
                This task list is empty. Click the{" "}
                <span className="font-medium text-violet-600">
                    Add Task
                </span>{" "}
                button below to create your first task.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-violet-600 shadow-sm">
                <Plus size={16} />
                Add Task
            </div>
        </div>
    );
}
