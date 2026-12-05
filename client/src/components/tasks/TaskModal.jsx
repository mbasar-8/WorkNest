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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-2xl leading-none text-gray-400 transition hover:text-gray-600"
                    >
                        &times;
                    </button>
                </div>

                <TaskForm
                    initialValues={initialValues}
                    onSubmit={onSubmit}
                    isSubmitting={isSubmitting}
                    submitText={submitText}
                    onCancel={onClose}
                />
            </div>
        </div>
    );
}
