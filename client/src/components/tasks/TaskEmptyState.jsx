import { ClipboardList } from "lucide-react";

export default function TaskEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center">
            <ClipboardList
                size={48}
                className="mb-4 text-gray-400"
            />

            <h3 className="text-lg font-semibold text-gray-700">
                No tasks yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
                Create your first task to start tracking work in
                this list.
            </p>
        </div>
    );
}
