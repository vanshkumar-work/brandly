import { z } from "zod";

export const BUDGET_RANGE_OPTIONS = [
  "Barter / Product Seeding Only",
  "Under ₹50,000 ($600)",
  "₹50,000 – ₹2,00,000 ($600 – $2,500)",
  "₹2,00,000 – ₹5,00,000 ($2,500 – $6,000)",
  "₹5,00,000+ ($6,000+)",
] as const;

export const PLATFORM_OPTIONS = [
  "Instagram Reels & Stories",
  "YouTube Shorts & Integrations",
  "LinkedIn",
  "X (Twitter)",
  "UGC Only (Ad Creatives)",
] as const;

export const brandEnquirySchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or brand name."),
  contactPerson: z
    .string()
    .trim()
    .min(2, "Please enter the contact person's name."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s()-]{8,18}$/,
      "Please enter a valid phone or WhatsApp number."
    ),
  budgetRange: z
    .string()
    .min(1, "Please select an estimated budget range."),
  preferredPlatforms: z
    .array(z.string())
    .min(1, "Please select at least one preferred platform."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a short brief (at least 15 characters).")
    .max(1500, "Please keep your brief under 1,500 characters."),
});

export type BrandEnquiryValues = z.infer<typeof brandEnquirySchema>;
