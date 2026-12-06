import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";

import { workspaceSchema } from "../../schemas/workspace/workspaceSchema";

import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import Textarea from "../ui/Textarea";
import FormError from "../ui/FormError";

export default function WorkspaceForm({
    mode = "create",
    initialData = {},
    onSubmit,
}) {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(workspaceSchema),
        defaultValues: {
            name: initialData.name ?? "",
            description: initialData.description ?? "",
        },
    });

    const description = useWatch({
        control,
        name: "description",
        defaultValue: initialData.description ?? "",
    }) ?? "";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
                <Label htmlFor="name">
                    Workspace name
                </Label>

                <Input
                    id="name"
                    type="text"
                    placeholder="e.g. Product Development"
                    autoComplete="off"
                    maxLength={100}
                    {...register("name")}
                />

                <FormError message={errors.name?.message} />

                <p className="mt-2 text-xs text-gray-500">
                    Choose a clear name that describes your workspace.
                </p>
            </div>

            <div>
                <Label htmlFor="description">
                    Description
                    <span className="ml-1 font-normal text-gray-400">
                        (Optional)
                    </span>
                </Label>

                <Textarea
                    id="description"
                    rows={5}
                    maxLength={500}
                    placeholder="Describe what this workspace is for..."
                    {...register("description")}
                />

                <div className="mt-1 flex items-start justify-between gap-3">
                    <FormError message={errors.description?.message} />

                    <span className="ml-auto shrink-0 text-xs text-gray-400">
                        {description.length}/500
                    </span>
                </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <Link
                    to="/workspaces"
                    className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                    Cancel
                </Link>

                <Button
                    type="submit"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    fullWidth
                >
                    {mode === "create" ? "Create Workspace" : "Save Changes"}
                </Button>
            </div>
        </form>
    );
}
