import Modal from "../ui/Modal";
import TaskForm from "./TaskForm";

export default function TaskModal({
    title,
    initialValues,
    onSubmit,
    isSubmitting = false,
    submitText,
    onClose,
}) {
    return (
        <Modal
            title={title}
            onClose={onClose}
        >
            <TaskForm
                initialValues={initialValues}
                onSubmit={onSubmit}
                isSubmitting={isSubmitting}
                submitText={submitText}
                onCancel={onClose}
            />
        </Modal>
    );
}
