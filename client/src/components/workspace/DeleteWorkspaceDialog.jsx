import { TriangleAlert } from "lucide-react";

export default function DeleteWorkspaceDialog({
    open,
    workspace,
    loading = false,
    onClose,
    onConfirm,
}) {
    if (!open || !workspace) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
                <div className="p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                        <TriangleAlert
                            size={28}
                            className="text-red-600"
                        />
                    </div>

                    <h2 className="mt-6 text-2xl font-bold text-gray-900">
                        Delete Workspace
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-gray-600">
                        Are you sure you want to delete{" "}
                        <span className="font-semibold text-gray-900">
                            "{workspace.name}"
                        </span>
                        ? This action cannot be undone.
                    </p>
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-gray-200 p-6 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-xl border border-gray-300 px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className="rounded-xl bg-red-600 px-5 py-2.5 font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading
                            ? "Deleting..."
                            : "Delete Workspace"}
                    </button>
                </div>
            </div>
        </div>
    );
}
