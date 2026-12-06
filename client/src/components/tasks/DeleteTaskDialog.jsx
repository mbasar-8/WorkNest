import Modal from "../ui/Modal";

export default function DeleteTaskDialog({
    open,
    task,
    loading,
    onClose,
    onConfirm,
}) {
    if (!open || !task) {
        return null;
    }

    return (
        <Modal
            title="Delete Task"
            onClose={onClose}
        >
            <div className="space-y-4">
                <p className="text-sm leading-6 text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-gray-900">
                        "{task.title}"
                    </span>
                    ?
                </p>

                <p className="text-sm text-red-600">
                    This action cannot be undone.
                </p>

                <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading
                            ? "Deleting..."
                            : "Delete Task"}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
