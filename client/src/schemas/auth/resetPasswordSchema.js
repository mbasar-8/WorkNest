import { z } from "zod";

export const resetPasswordSchema = z
  .object({
    email: z.string().trim().email("Please enter a valid email address."),

    otp: z
      .string()
      .trim()
      .length(6, "OTP must be exactly 6 digits.")
      .regex(/^\d{6}$/, "OTP must contain only numbers."),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[0-9]/, "Password must contain at least one number.")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character.",
      ),

    passwordConfirmation: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    path: ["passwordConfirmation"],
    message: "Passwords do not match.",
  });
