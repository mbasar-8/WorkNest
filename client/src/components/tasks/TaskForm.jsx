import { useForm } from "react-hook-form";

export default function TaskForm({
    initialValues = {},
    onSubmit,
    isSubmitting = false,
    submitText = "Save",
    cancelText = "Cancel",
    onCancel,
}) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            title: initialValues.title ?? "",
            description:
                initialValues.description ?? "",
            priority:
                initialValues.priority ?? "medium",
            due_date:
                initialValues.due_date ?? "",
        },
    });

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
        >
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Title
                </label>

                <input
                    type="text"
                    {...register("title", {
                        required: "Title is required.",
                        maxLength: {
                            value: 255,
                            message:
                                "Title cannot exceed 255 characters.",
                        },
                    })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    placeholder="Enter task title"
                />

                {errors.title && (
                    <p className="mt-1 text-sm text-red-600">
                        {errors.title.message}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Description
                </label>

                <textarea
                    rows={4}
                    {...register("description")}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    placeholder="Task description (optional)"
                />
            </div>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Priority
                    </label>

                    <select
                        {...register("priority")}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Due Date
                    </label>

                    <input
                        type="date"
                        {...register("due_date")}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />

                    {errors.due_date && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.due_date.message}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                >
                    {cancelText}
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting
                        ? "Saving..."
                        : submitText}
                </button>
            </div>
        </form>
    );
}
