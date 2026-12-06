import { useForm } from "react-hook-form";

import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import Textarea from "../ui/Textarea";
import Select from "../ui/Select";
import FormError from "../ui/FormError";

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
            className="space-y-6"
        >
            <div>
                <Label htmlFor="title">
                    Title
                </Label>

                <Input
                    id="title"
                    placeholder="Enter task title"
                    {...register("title", {
                        required: "Title is required.",
                        maxLength: {
                            value: 255,
                            message:
                                "Title cannot exceed 255 characters.",
                        },
                    })}
                />

                {errors.title && (
                    <FormError>
                        {errors.title.message}
                    </FormError>
                )}
            </div>

            <div>
                <Label htmlFor="description">
                    Description
                </Label>

                <Textarea
                    id="description"
                    rows={4}
                    placeholder="Task description (optional)"
                    {...register("description")}
                />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                    <Label htmlFor="priority">
                        Priority
                    </Label>

                    <Select
                        id="priority"
                        {...register("priority")}
                    >
                        <option value="low">
                            Low
                        </option>

                        <option value="medium">
                            Medium
                        </option>

                        <option value="high">
                            High
                        </option>

                        <option value="urgent">
                            Urgent
                        </option>
                    </Select>
                </div>

                <div>
                    <Label htmlFor="due_date">
                        Due Date
                    </Label>

                    <Input
                        id="due_date"
                        type="date"
                        {...register("due_date")}
                    />

                    {errors.due_date && (
                        <FormError>
                            {errors.due_date.message}
                        </FormError>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                    {cancelText}
                </button>

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-auto px-5"
                >
                    {isSubmitting
                        ? "Saving..."
                        : submitText}
                </Button>
            </div>
        </form>
    );
}
