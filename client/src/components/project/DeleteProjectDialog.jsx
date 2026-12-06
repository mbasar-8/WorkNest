import Modal from "../ui/Modal";

export default function DeleteProjectDialog({
    open,
    project,
    loading,
    onClose,
    onConfirm,
}) {
    if (!open || !project) {
        return null;
    }

    return (
        <Modal
            title="Delete Project"
            onClose={onClose}
        >
            <div className="space-y-4">
                <p className="text-sm leading-6 text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-gray-900">
                        "{project.name}"
                    </span>
                    ?
                </p>

                <p className="text-sm text-red-600">
                    This action will permanently delete the
                    project along with all related task lists
                    and tasks.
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
                            : "Delete Project"}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
