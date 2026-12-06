import Modal from "../ui/Modal";

export default function DeleteTaskListDialog({
    open,
    taskList,
    loading,
    onClose,
    onConfirm,
}) {
    if (!open || !taskList) {
        return null;
    }

    return (
        <Modal
            title="Delete Task List"
            onClose={onClose}
        >
            <div className="space-y-4">
                <p className="text-sm leading-6 text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-gray-900">
                        "{taskList.name}"
                    </span>
                    ?
                </p>

                <p className="text-sm text-red-600">
                    All tasks inside this task list will also be permanently deleted.
                </p>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-xl border border-gray-300 px-4 py-2 font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className="rounded-xl bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading
                            ? "Deleting..."
                            : "Delete Task List"}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
