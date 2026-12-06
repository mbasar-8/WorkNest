import Modal from "../ui/Modal";
import Button from "../ui/Button";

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
            <div className="space-y-5">
                <p className="text-sm leading-6 text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-gray-900">
                        {project.name}
                    </span>
                    ?
                </p>

                <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                    <p className="text-sm leading-6 text-red-700">
                        This action will permanently delete the project along
                        with all related task lists and tasks. This cannot be
                        undone.
                    </p>
                </div>

                <div className="flex flex-col-reverse gap-2 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="secondary"
                        fullWidth={false}
                        disabled={loading}
                        onClick={onClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        variant="danger"
                        fullWidth={false}
                        loading={loading}
                        disabled={loading}
                        onClick={onConfirm}
                    >
                        Delete Project
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
