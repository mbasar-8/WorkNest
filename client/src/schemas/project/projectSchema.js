import { z } from "zod";

export const projectSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Project name is required.")
        .max(150, "Project name cannot exceed 150 characters."),

    description: z
        .string()
        .max(5000, "Description cannot exceed 5000 characters.")
        .optional()
        .or(z.literal("")),

    color: z
        .string()
        .max(20, "Color cannot exceed 20 characters.")
        .optional()
        .or(z.literal("")),

    start_date: z.string().optional().or(z.literal("")),

    due_date: z.string().optional().or(z.literal("")),

    status: z.enum(["active", "archived"]).optional(),
});
