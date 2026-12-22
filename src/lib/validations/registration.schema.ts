
import { z } from "zod";

export const registrationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters.")
      .max(80, "Name cannot exceed 80 characters."),

    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(254, "Email is too long."),

    password: z
      .string()
      .min(6, "Password must contain at least 6 characters.")
      .max(128, "Password cannot exceed 128 characters.")
      .regex(
        /[A-Z]/,
        "At least one uppercase letter is required."
      )
      .regex(
        /[a-z]/,
        "At least one lowercase letter is required."
      ),

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password."),

    image: z
      .string()
      .trim()
      .refine((value) => {
        if (!value) return true;

        try {
          const url = new URL(value);

          return (
            url.protocol === "https:" ||
            url.protocol === "http:"
          );
        } catch {
          return false;
        }
      }, "Please provide a valid image URL."),
  })
  .refine(
    (values) => values.password === values.confirmPassword,
    {
      message: "Passwords do not match.",
      path: ["confirmPassword"],
    }
  );

export type RegistrationFormValues = z.infer<
  typeof registrationSchema
>;
