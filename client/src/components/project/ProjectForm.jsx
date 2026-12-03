import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import Textarea from "../ui/Textarea";
import Select from "../ui/Select";
import ColorInput from "../ui/ColorInput";

import { projectSchema } from "../../schemas/project/projectSchema";

export default function ProjectForm({
    initialData = null,
    onSubmit,
    isSubmitting = false,
}) {
    const { workspaceSlug } = useParams();

    const isEditing = Boolean(initialData);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            name: "",
            description: "",
            color: "#6366f1",
            start_date: "",
            due_date: "",
            status: "active",
        },
    });

    useEffect(() => {
        if (initialData) {
            reset({
                name: initialData.name || "",
                description: initialData.description || "",
                color: initialData.color || "#6366f1",
                start_date: initialData.start_date || "",
                due_date: initialData.due_date || "",
                status: initialData.status || "active",
            });
        }
    }, [initialData, reset]);

    const submitHandler = (values) => {
        const payload = {
            ...values,
            description: values.description || null,
            color: values.color || null,
            start_date: values.start_date || null,
            due_date: values.due_date || null,
        };

        onSubmit(payload);
    };

    return (
        <form
            onSubmit={handleSubmit(submitHandler)}
            className="space-y-5"
        >
            <div>
                <Label htmlFor="name">
                    Project Name
                </Label>

                <Input
                    id="name"
                    placeholder="Enter project name"
                    {...register("name")}
                />

                {errors.name && (
                    <p className="mt-1 text-sm text-red-600">
                        {errors.name.message}
                    </p>
                )}
            </div>

            <div>
                <Label htmlFor="description">
                    Description
                </Label>

                <Textarea
                    id="description"
                    rows={4}
                    placeholder="Describe your project..."
                    {...register("description")}
                />

                {errors.description && (
                    <p className="mt-1 text-sm text-red-600">
                        {errors.description.message}
                    </p>
                )}
            </div>

            <div>
                <Label htmlFor="color">
                    Project Color
                </Label>

                <ColorInput
                    id="color"
                    {...register("color")}
                />

                {errors.color && (
                    <p className="mt-1 text-sm text-red-600">
                        {errors.color.message}
                    </p>
                )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <Label htmlFor="start_date">
                        Start Date
                    </Label>

                    <Input
                        id="start_date"
                        type="date"
                        {...register("start_date")}
                    />

                    {errors.start_date && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.start_date.message}
                        </p>
                    )}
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
                        <p className="mt-1 text-sm text-red-600">
                            {errors.due_date.message}
                        </p>
                    )}
                </div>
            </div>

            {isEditing && (
                <div>
                    <Label htmlFor="status">
                        Project Status
                    </Label>

                    <Select
                        id="status"
                        {...register("status")}
                    >
                        <option value="active">
                            Active
                        </option>

                        <option value="archived">
                            Archived
                        </option>
                    </Select>

                    {errors.status && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.status.message}
                        </p>
                    )}
                </div>
            )}

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <Link
                    to={`/workspaces/${workspaceSlug}/projects`}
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
                            ? "Update Project"
                            : "Create Project"}
                </Button>
            </div>
        </form>
    );
}
