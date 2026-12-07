import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm, useWatch, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ListTodo, Hash } from "lucide-react";

import { taskListSchema } from "../../schemas/taskList/taskListSchema";

import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import ColorInput from "../ui/ColorInput";
import FormError from "../ui/FormError";

const DEFAULT_COLOR = "#E5E7EB";

export default function TaskListForm({
    initialData,
    onSubmit,
    isSubmitting = false,
}) {
    const { workspaceSlug, projectSlug } = useParams();

    const taskListsPath = `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`;

    // Extract primitive values to prevent unnecessary effect executions.
    const initialName = initialData?.name ?? "";
    const initialPosition = initialData?.position ?? "";
    const initialColor = initialData?.color ?? "";

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(taskListSchema),
        defaultValues: {
            name: initialName,
            position: initialPosition,
            color: initialColor,
        },
    });

    const color = useWatch({
        control,
        name: "color",
    });

    // Reset only when actual initial field values change.
    useEffect(() => {
        reset({
            name: initialName,
            position: initialPosition,
            color: initialColor,
        });
    }, [
        initialName,
        initialPosition,
        initialColor,
        reset,
    ]);

    const handleFormSubmit = (values) => {
        onSubmit({
            ...values,
            position: values.position ?? null,
            color: values.color || null,
        });
    };

    return (
        <form
            onSubmit={handleSubmit(handleFormSubmit)}
            className="space-y-6"
        >
            <div className="space-y-2">
                <Label htmlFor="task-list-name">
                    Task List Name
                </Label>

                <Input
                    id="task-list-name"
                    placeholder="e.g. In Progress"
                    {...register("name")}
                    disabled={isSubmitting}
                />

                <FormError message={errors.name?.message} />
            </div>

            <div className="space-y-2">
                <Label htmlFor="task-list-position">
                    Position
                </Label>

                <div className="relative">
                    <Hash
                        size={17}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <Input
                        id="task-list-position"
                        type="number"
                        min="1"
                        step="1"
                        placeholder="e.g. 1"
                        className="pl-10"
                        {...register("position")}
                        disabled={isSubmitting}
                    />
                </div>

                <p className="text-xs leading-5 text-text-secondary">
                    Set the display order of this task list. Leave blank
                    to use the default order.
                </p>

                <FormError message={errors.position?.message} />
            </div>

            <div className="space-y-3">
                <div>
                    <Label htmlFor="task-list-color">
                        List Color
                    </Label>

                    <p className="mt-1 text-xs leading-5 text-text-secondary">
                        Choose a color to visually identify this task list.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <Controller
                        name="color"
                        control={control}
                        render={({ field }) => (
                            <ColorInput
                                id="task-list-color"
                                name={field.name}
                                ref={field.ref}
                                value={field.value || DEFAULT_COLOR}
                                onChange={(event) =>
                                    field.onChange(event.target.value)
                                }
                                onBlur={field.onBlur}
                                disabled={isSubmitting}
                                helperText="Choose a color"
                            />
                        )}
                    />

                    <div className="flex items-center gap-2 rounded-lg border border-border bg-slate-50 px-3 py-2">
                        <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{
                                backgroundColor: color || DEFAULT_COLOR,
                            }}
                        />

                        <span className="text-sm font-medium text-text-secondary">
                            {color || "Default"}
                        </span>
                    </div>
                </div>

                <FormError message={errors.color?.message} />
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                <Link
                    to={taskListsPath}
                    aria-disabled={isSubmitting}
                    onClick={(event) => {
                        if (isSubmitting) {
                            event.preventDefault();
                        }
                    }}
                    className="
                        inline-flex items-center justify-center
                        rounded-lg border border-border-strong
                        bg-white px-4 py-2.5
                        text-sm font-semibold text-text-primary
                        transition-colors duration-200
                        hover:bg-slate-50
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-brand-500
                        focus-visible:ring-offset-2
                        aria-disabled:pointer-events-none
                        aria-disabled:opacity-50
                    "
                >
                    Cancel
                </Link>

                <Button
                    type="submit"
                    fullWidth
                    loading={isSubmitting}
                    disabled={isSubmitting}
                >
                    <ListTodo size={17} />
                    {initialData?.id
                        ? "Update Task List"
                        : "Create Task List"}
                </Button>
            </div>
        </form>
    );
}
