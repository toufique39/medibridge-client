
import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),

  password: z
    .string()
    .min(6, "Password must contain at least 6 characters.")
    .max(128, "Password cannot exceed 128 characters."),

  rememberMe: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
