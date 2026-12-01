import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { workspaceSchema } from "../../schemas/workspace/workspaceSchema";

import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import Textarea from "../ui/Textarea";

import { Link } from "react-router-dom";

export default function WorkspaceForm({
    mode = "create",
    initialData = {},
    onSubmit,
}) {

    const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
} = useForm({
    resolver: zodResolver(workspaceSchema),
    defaultValues: {
        name: initialData.name ?? "",
        description: initialData.description ?? "",
    },
});
    return (
        <form
    onSubmit={handleSubmit(onSubmit)}
    className="space-y-6"
>
            <div>
                <Label htmlFor="name">
                    Workspace Name
                </Label>

                <Input
    id="name"
    type="text"
    placeholder="Enter workspace name"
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
    placeholder="Enter workspace description"
    {...register("description")}
/>

{errors.description && (
    <p className="mt-1 text-sm text-red-600">
        {errors.description.message}
    </p>
)}
            </div>

            <div className="flex justify-end gap-3">
    <Link
        to="/workspaces"
        className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100"
    >
        Cancel
    </Link>

    <Button
        type="submit"
        disabled={isSubmitting}
    >
        {isSubmitting
            ? "Saving..."
            : mode === "create"
                ? "Create Workspace"
                : "Update Workspace"}
    </Button>
</div>
        </form>
    );
}
