import { AlertTriangle } from "lucide-react";

import Modal from "../ui/Modal";
import Button from "../ui/Button";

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
            <div className="space-y-5">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50">
                        <AlertTriangle
                            size={20}
                            className="text-red-600"
                            aria-hidden="true"
                        />
                    </div>

                    <div className="min-w-0">
                        <p className="text-sm leading-6 text-text-secondary">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-text-primary">
                                "{taskList.name}"
                            </span>
                            ?
                        </p>

                        <p className="mt-2 text-sm leading-6 text-red-600">
                            All tasks inside this task list will also be
                            permanently deleted. This action cannot be undone.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        size="md"
                        fullWidth={false}
                        disabled={loading}
                        onClick={onClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        variant="danger"
                        size="md"
                        fullWidth={false}
                        loading={loading}
                        loadingText="Deleting..."
                        disabled={loading}
                        onClick={onConfirm}
                    >
                        Delete Task List
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
