import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => !val || /^[+]?[\d\s()-]{8,18}$/.test(val),
      "Please enter a valid phone number or leave blank."
    )
    .optional(),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(1500, "Message must be under 1,500 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
