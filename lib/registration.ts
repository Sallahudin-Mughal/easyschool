import { z } from "zod";
export const registrationSchema = z
  .object({
    plan: z.enum(["trial", "starter", "standard", "premium", "enterprise"]),
    billing: z.enum(["monthly", "yearly"]),
    schoolName: z.string().trim().min(2, "Enter your school name.").max(120),
    subdomain: z
      .string()
      .trim()
      .min(3, "Use at least 3 characters.")
      .max(60)
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Use lowercase letters, numbers and single hyphens.",
      )
      .refine(
        (v) =>
          ![
            "www",
            "admin",
            "api",
            "app",
            "mail",
            "support",
            "easyschool",
          ].includes(v),
        "This school address is reserved.",
      ),
    city: z.string().trim().min(2, "Enter your city.").max(100),
    province: z.enum(
      [
        "Punjab",
        "Sindh",
        "Khyber Pakhtunkhwa",
        "Balochistan",
        "Islamabad Capital Territory",
        "Gilgit-Baltistan",
        "Azad Jammu and Kashmir",
      ],
      { error: "Select your province or territory." },
    ),
    address: z.string().trim().max(500),
    schoolPhone: z.string().trim().max(30),
    schoolEmail: z.union([
      z.literal(""),
      z.email("Enter a valid school email."),
    ]),
    adminName: z
      .string()
      .trim()
      .min(2, "Enter the administrator’s full name.")
      .max(120),
    adminPhone: z.string().trim().max(30),
    adminEmail: z.email("Enter a valid administrator email.").max(254),
    password: z
      .string()
      .min(8, "Use at least 8 characters.")
      .max(128)
      .regex(/[A-Za-z]/, "Include a letter.")
      .regex(/[0-9]/, "Include a number."),
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });
export type RegistrationInput = z.infer<typeof registrationSchema>;
export type FieldErrors = Partial<
  Record<keyof RegistrationInput | "logo", string>
>;
export const MAX_LOGO_BYTES = 2 * 1024 * 1024;
export function logoError(file: { size: number; type: string }) {
  if (file.size > MAX_LOGO_BYTES) return "Choose an image smaller than 2 MB.";
  if (
    file.size &&
    !["image/png", "image/jpeg", "image/webp"].includes(file.type)
  )
    return "Choose a PNG, JPEG or WebP image.";
  return null;
}
