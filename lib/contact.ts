import { z } from "zod";

export const demoRequestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(120, "Keep your name under 120 characters."),
  email: z.email("Enter a valid email address.").max(254),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone number we can reach you on.")
    .max(30, "Keep the phone number under 30 characters.")
    .regex(/^[+()\d\s-]+$/, "Use digits, spaces, +, - or brackets."),
  city: z.string().trim().min(2, "Enter your city.").max(100),
  schoolName: z
    .string()
    .trim()
    .min(2, "Enter your school name.")
    .max(120, "Keep the school name under 120 characters."),
});

export type DemoRequest = z.infer<typeof demoRequestSchema>;
export type DemoFieldErrors = Partial<Record<keyof DemoRequest, string>>;
