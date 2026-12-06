import { useEffect } from "react";
import { TriangleAlert, X } from "lucide-react";

import Button from "../ui/Button";

export default function DeleteWorkspaceDialog({
    open,
    workspace,
    loading = false,
    onClose,
    onConfirm,
}) {
    useEffect(() => {
        if (!open || loading) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, loading, onClose]);

    if (!open || !workspace) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-4 backdrop-blur-[2px]"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !loading) {
                    onClose();
                }
            }}
        >
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="delete-workspace-title"
                aria-describedby="delete-workspace-description"
                className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
            >
                <div className="flex items-start justify-between gap-4 p-6 pb-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                        <TriangleAlert size={23} />
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        aria-label="Close dialog"
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="px-6 pb-6">
                    <h2
                        id="delete-workspace-title"
                        className="text-xl font-bold text-gray-900"
                    >
                        Delete workspace?
                    </h2>

                    <p
                        id="delete-workspace-description"
                        className="mt-3 text-sm leading-6 text-gray-500"
                    >
                        Are you sure you want to delete{" "}
                        <span className="font-semibold text-gray-900">
                            {workspace.name}
                        </span>
                        ? This action cannot be undone.
                    </p>

                    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={onClose}
                            disabled={loading}
                            fullWidth={false}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="button"
                            variant="danger"
                            onClick={onConfirm}
                            loading={loading}
                            disabled={loading}
                            fullWidth={false}
                        >
                            Delete Workspace
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
