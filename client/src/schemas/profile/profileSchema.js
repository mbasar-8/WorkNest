import { z } from "zod";

export const profileSchema = z.object({
  avatar: z
    .string()
    .max(255, "Avatar URL must not exceed 255 characters.")
    .optional()
    .or(z.literal("")),

  phone: z
    .string()
    .max(20, "Phone number must not exceed 20 characters.")
    .optional()
    .or(z.literal("")),

  bio: z
    .string()
    .max(1000, "Bio must not exceed 1000 characters.")
    .optional()
    .or(z.literal("")),

  timezone: z
    .string()
    .max(100, "Timezone must not exceed 100 characters.")
    .optional()
    .or(z.literal("")),
});
