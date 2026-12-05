import { z } from "zod";

export const verifyEmailSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),

  otp: z
    .string()
    .trim()
    .length(6, "OTP must be exactly 6 digits.")
    .regex(/^\d{6}$/, "OTP must contain only numbers."),
});
