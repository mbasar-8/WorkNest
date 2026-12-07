import { useEffect } from "react";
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
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            title: initialValues.title ?? "",
            description: initialValues.description ?? "",
            priority: initialValues.priority ?? "medium",
            due_date: initialValues.due_date ?? "",
        },
    });

    useEffect(() => {
        reset({
            title: initialValues.title ?? "",
            description: initialValues.description ?? "",
            priority: initialValues.priority ?? "medium",
            due_date: initialValues.due_date ?? "",
        });
    }, [
        initialValues.title,
        initialValues.description,
        initialValues.priority,
        initialValues.due_date,
        reset,
    ]);

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
        >
            <div>
                <Label htmlFor="title">
                    Task Title
                </Label>

                <Input
                    id="title"
                    placeholder="e.g. Design the dashboard"
                    autoFocus
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.title)}
                    {...register("title", {
                        required: "Task title is required.",
                        validate: (value) =>
                            value.trim().length > 0 ||
                            "Task title cannot be empty.",
                        maxLength: {
                            value: 255,
                            message: "Title cannot exceed 255 characters.",
                        },
                    })}
                />

                <FormError message={errors.title?.message} />
            </div>

            <div>
                <Label htmlFor="description">
                    Description
                    <span className="ml-1 font-normal text-text-muted">
                        (Optional)
                    </span>
                </Label>

                <Textarea
                    id="description"
                    rows={4}
                    placeholder="Add more details about this task..."
                    disabled={isSubmitting}
                    {...register("description")}
                />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <Label htmlFor="priority">
                        Priority
                    </Label>

                    <Select
                        id="priority"
                        disabled={isSubmitting}
                        {...register("priority")}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                    </Select>
                </div>

                <div>
                    <Label htmlFor="due_date">
                        Due Date
                        <span className="ml-1 font-normal text-text-muted">
                            (Optional)
                        </span>
                    </Label>

                    <Input
                        id="due_date"
                        type="date"
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.due_date)}
                        {...register("due_date")}
                    />

                    <FormError message={errors.due_date?.message} />
                </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                <Button
                    type="button"
                    variant="outline"
                    fullWidth={false}
                    disabled={isSubmitting}
                    onClick={onCancel}
                >
                    {cancelText}
                </Button>

                <Button
                    type="submit"
                    fullWidth={false}
                    loading={isSubmitting}
                    loadingText="Saving..."
                >
                    {submitText}
                </Button>
            </div>
        </form>
    );
}
