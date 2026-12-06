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
import FormError from "../ui/FormError";

import { projectSchema } from "../../schemas/project/projectSchema";

const defaultValues = {
    name: "",
    description: "",
    color: "#6366f1",
    start_date: "",
    due_date: "",
    status: "active",
};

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
        defaultValues,
    });

    useEffect(() => {
        if (initialData) {
            reset({
                name: initialData.name ?? "",
                description: initialData.description ?? "",
                color: initialData.color ?? "#6366f1",
                start_date: initialData.start_date ?? "",
                due_date: initialData.due_date ?? "",
                status: initialData.status ?? "active",
            });
        } else {
            reset(defaultValues);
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
            className="space-y-6"
        >
            <div>
                <Label htmlFor="name" required>
                    Project Name
                </Label>

                <Input
                    id="name"
                    placeholder="e.g. Website Redesign"
                    autoComplete="off"
                    aria-invalid={Boolean(errors.name)}
                    {...register("name")}
                />

                <FormError message={errors.name?.message} />
            </div>

            <div>
                <Label htmlFor="description">
                    Description
                </Label>

                <Textarea
                    id="description"
                    rows={4}
                    placeholder="Describe the goals and scope of this project..."
                    aria-invalid={Boolean(errors.description)}
                    {...register("description")}
                />

                <FormError message={errors.description?.message} />
            </div>

            <div>
                <Label htmlFor="color">
                    Project Color
                </Label>

                <div className="flex flex-wrap items-center gap-3">
                    <ColorInput
                        id="color"
                        {...register("color")}
                    />
                    <p className="text-xs text-gray-500">
                        Choose a color to identify this project.
                    </p>
                </div>

                <FormError message={errors.color?.message} />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <Label htmlFor="start_date">
                        Start Date
                    </Label>

                    <div className="relative">
                        <Input
                            id="start_date"
                            type="date"
                            {...register("start_date")}
                        />
                    </div>

                    <FormError message={errors.start_date?.message} />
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

                    <FormError message={errors.due_date?.message} />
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
                        <option value="active">Active</option>
                        <option value="archived">Archived</option>
                    </Select>

                    <FormError message={errors.status?.message} />
                </div>
            )}

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
                <Link
                    to={`/workspaces/${workspaceSlug}/projects`}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                    Cancel
                </Link>

                <Button
                    type="submit"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    fullWidth={false}
                >
                    {isEditing ? "Update Project" : "Create Project"}
                </Button>
            </div>
        </form>
    );
}
