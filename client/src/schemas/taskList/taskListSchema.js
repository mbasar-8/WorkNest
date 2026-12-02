import { z } from "zod";

export const taskListSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Task list name is required.")
        .max(150, "Task list name must not exceed 150 characters."),

    position: z
        .union([
            z.number(),
            z.string(),
        ])
        .optional()
        .transform((value) => {
            if (value === "" || value === undefined) {
                return undefined;
            }

            return Number(value);
        })
        .refine(
            (value) =>
                value === undefined ||
                (Number.isInteger(value) && value >= 1),
            {
                message: "Position must be at least 1.",
            }
        ),

    color: z
        .string()
        .trim()
        .max(20, "Color must not exceed 20 characters.")
        .optional()
        .or(z.literal("")),
});
