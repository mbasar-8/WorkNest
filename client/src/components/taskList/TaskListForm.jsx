import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import ColorInput from "../ui/ColorInput";
import FormError from "../ui/FormError";

import { taskListSchema } from "../../schemas/taskList/taskListSchema";

export default function TaskListForm({
    initialData = null,
    onSubmit,
    isSubmitting = false,
}) {
    const { workspaceSlug, projectSlug } = useParams();

    const isEditing = Boolean(initialData);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(taskListSchema),
        defaultValues: {
            name: "",
            position: "",
            color: "",
        },
    });

    useEffect(() => {
        if (initialData) {
            reset({
                name: initialData.name ?? "",
                position: initialData.position ?? "",
                color: initialData.color ?? "",
            });
        }
    }, [initialData, reset]);

    const submitHandler = (values) => {
        const payload = {
            ...values,
            position:
                values.position === undefined
                    ? null
                    : values.position,
            color: values.color || null,
        };

        onSubmit(payload);
    };

    return (
        <form
            onSubmit={handleSubmit(submitHandler)}
            className="space-y-6"
        >
            <div>
                <Label htmlFor="name">
                    Task List Name
                </Label>

                <Input
                    id="name"
                    placeholder="Enter task list name"
                    {...register("name")}
                />

                {errors.name && (
                    <FormError>
                        {errors.name.message}
                    </FormError>
                )}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
                <div>
                    <Label htmlFor="position">
                        Position
                    </Label>

                    <Input
                        id="position"
                        type="number"
                        min={1}
                        placeholder="Leave empty for automatic"
                        {...register("position")}
                    />

                    <p className="mt-2 text-xs text-gray-500">
                        Leave empty to automatically place this task list.
                    </p>

                    {errors.position && (
                        <FormError>
                            {errors.position.message}
                        </FormError>
                    )}
                </div>

                <div>
                    <Label htmlFor="color">
                        Color
                    </Label>

                    <ColorInput
                        id="color"
                        {...register("color")}
                    />

                    <p className="mt-2 text-xs text-gray-500">
                        Optional. Choose a color to make this task list easier to identify.
                    </p>

                    {errors.color && (
                        <FormError>
                            {errors.color.message}
                        </FormError>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
                <Link
                    to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`}
                    className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                    Cancel
                </Link>

                <Button
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? "Saving..."
                        : isEditing
                            ? "Update Task List"
                            : "Create Task List"}
                </Button>
            </div>
        </form>
    );
}
