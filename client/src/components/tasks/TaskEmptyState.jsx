import { ClipboardList, Plus } from "lucide-react";

export default function TaskEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-white px-5 py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
                <ClipboardList
                    size={26}
                    className="text-brand-600"
                    aria-hidden="true"
                />
            </div>

            <h3 className="mt-4 text-base font-semibold text-text-primary">
                No Tasks Yet
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-6 text-text-secondary">
                This task list is empty. Use the Add Task button below
                to create your first task and get things moving.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
                <Plus size={16} aria-hidden="true" />
                Add Task
            </div>
        </div>
    );
}
