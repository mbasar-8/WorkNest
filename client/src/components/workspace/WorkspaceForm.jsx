import { useForm } from "react-hook-form";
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

                <FormError message={errors.name?.message} />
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

                <FormError message={errors.description?.message} />
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Link
                    to="/workspaces"
                    className="rounded-xl border border-gray-300 px-5 py-3 text-center text-sm font-medium text-gray-700 transition duration-200 hover:bg-gray-100"
                >
                    Cancel
                </Link>

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="sm:w-auto"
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
