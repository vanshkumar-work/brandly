import { z } from "zod";

export const contactSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long.")
    .refine(
      (val) => !val || /^[+]?[\d\s()-]{8,18}$/.test(val),
      "Please enter a valid phone number or leave blank."
    )
    .optional(),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(150, "Subject must be under 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(1500, "Message must be under 1,500 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
