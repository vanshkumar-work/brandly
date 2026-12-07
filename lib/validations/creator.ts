import { z } from "zod";
import {
  optionalOption,
  requiredOption,
  requiredOptionArray,
} from "@/lib/validations/helpers";

export const GENDER_OPTIONS = [
  "Prefer not to say",
  "Female",
  "Male",
  "Non-binary",
  "Other",
] as const;

export const AGE_RANGE_OPTIONS = [
  "18–24",
  "25–34",
  "35–44",
  "45+",
] as const;

export const FOLLOWER_RANGE_OPTIONS = [
  "1K – 10K (Nano)",
  "10K – 50K (Micro)",
  "50K – 100K (Mid-tier)",
  "100K – 500K (Macro)",
  "500K+ (Mega)",
] as const;

export const ENGAGEMENT_OPTIONS = [
  "Under 1%",
  "1% – 3%",
  "3% – 6%",
  "6% – 10%",
  "10%+",
] as const;

export const LANGUAGE_OPTIONS = [
  "English",
  "Hindi",
  "Tamil",
  "Telugu",
  "Marathi",
  "Bengali",
  "Kannada",
  "Gujarati",
  "Punjabi",
  "Malayalam",
  "Other",
] as const;

export const NICHE_OPTIONS = [
  "Fashion",
  "Beauty",
  "Food",
  "Tech",
  "Fitness",
  "Travel",
  "Lifestyle",
  "Parenting",
  "Gaming",
  "Education",
  "Finance",
] as const;

export const COLLABORATION_TYPE_OPTIONS = [
  "Paid",
  "Barter",
  "Both",
] as const;

export const EXPECTED_RATE_OPTIONS = [
  "Open to Barter / Gifted Only",
  "₹1,500 – ₹5,000 ($20 – $65)",
  "₹5,000 – ₹15,000 ($65 – $190)",
  "₹15,000 – ₹45,000 ($190 – $550)",
  "₹45,000 – ₹1,25,000 ($550 – $1,600)",
  "₹1,25,000+ ($1,600+)",
] as const;

const optionalUrlSchema = z
  .string()
  .trim()
  .max(300, "URL must be under 300 characters.")
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val.startsWith("http") ? val : `https://${val}`);
        const isHttp =
          parsed.protocol === "https:" || parsed.protocol === "http:";
        return isHttp && Boolean(parsed.hostname.includes("."));
      } catch {
        return false;
      }
    },
    { message: "Please enter a valid URL (e.g. https://youtube.com/@handle)." }
  );

export const creatorSchema = z.strictObject({
  // Step 1: Basic info
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s()-]{8,18}$/,
      "Please enter a valid phone or WhatsApp number (8–15 digits)."
    ),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(80, "City name must be under 80 characters."),
  gender: optionalOption(GENDER_OPTIONS),
  ageRange: requiredOption(
    AGE_RANGE_OPTIONS,
    "Please select your age range."
  ),

  // Step 2: Social presence
  instagramHandle: z
    .string()
    .trim()
    .min(2, "Please enter your Instagram handle (e.g. @yourhandle).")
    .max(100, "Instagram handle must be under 100 characters.")
    .regex(
      /^(@?[a-zA-Z0-9._]{1,60}|https?:\/\/(www\.)?instagram\.com\/[a-zA-Z0-9._/?=&%-]+)$/i,
      "Please enter a valid Instagram handle or profile URL."
    ),
  youtubeLink: optionalUrlSchema.optional().or(z.literal("")),
  otherPlatformLinks: z
    .string()
    .trim()
    .max(300, "Links must be under 300 characters.")
    .optional(),
  followerRange: requiredOption(
    FOLLOWER_RANGE_OPTIONS,
    "Please select your follower count range."
  ),
  averageEngagement: optionalOption(ENGAGEMENT_OPTIONS),
  languages: requiredOptionArray(
    LANGUAGE_OPTIONS,
    "Please select at least one content language."
  ),

  // Step 3: Collaboration preferences
  niches: requiredOptionArray(
    NICHE_OPTIONS,
    "Please select at least one content niche."
  ),
  collaborationType: z.enum(COLLABORATION_TYPE_OPTIONS, {
    message: "Please select your preferred collaboration type.",
  }),
  expectedRateRange: optionalOption(EXPECTED_RATE_OPTIONS),
  previousCollaborations: z
    .string()
    .trim()
    .max(800, "Please keep previous collaborations under 800 characters.")
    .optional(),

  // Step 4: Review and consent
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you agree to our Privacy Policy and Terms.",
  }),
});

export type CreatorFormValues = z.infer<typeof creatorSchema>;

export const CREATOR_STEP_FIELDS: Array<Array<keyof CreatorFormValues>> = [
  ["fullName", "email", "phone", "city", "gender", "ageRange"],
  [
    "instagramHandle",
    "youtubeLink",
    "otherPlatformLinks",
    "followerRange",
    "averageEngagement",
    "languages",
  ],
  [
    "niches",
    "collaborationType",
    "expectedRateRange",
    "previousCollaborations",
  ],
  ["consent"],
];
