import { z } from "zod";

export const workspaceSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Workspace name must be at least 3 characters.")
        .max(100, "Workspace name must not exceed 100 characters."),

    description: z
        .string()
        .trim()
        .max(500, "Description must not exceed 500 characters.")
        .optional()
        .or(z.literal("")),
});
