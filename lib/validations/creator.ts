import { z } from "zod";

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
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val.startsWith("http") ? val : `https://${val}`);
        return Boolean(parsed.hostname.includes("."));
      } catch {
        return false;
      }
    },
    { message: "Please enter a valid URL (e.g. https://youtube.com/@handle)." }
  );

export const creatorSchema = z.object({
  // Step 1: Basic info
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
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
    .min(2, "Please enter your city."),
  gender: z.string().optional(),
  ageRange: z
    .string()
    .min(1, "Please select your age range."),

  // Step 2: Social presence
  instagramHandle: z
    .string()
    .trim()
    .min(2, "Please enter your Instagram handle (e.g. @yourhandle)."),
  youtubeLink: optionalUrlSchema.optional().or(z.literal("")),
  otherPlatformLinks: z.string().trim().max(300).optional(),
  followerRange: z
    .string()
    .min(1, "Please select your follower count range."),
  averageEngagement: z.string().optional(),
  languages: z
    .array(z.string())
    .min(1, "Please select at least one content language."),

  // Step 3: Collaboration preferences
  niches: z
    .array(z.string())
    .min(1, "Please select at least one content niche."),
  collaborationType: z.enum(["Paid", "Barter", "Both"], {
    message: "Please select your preferred collaboration type.",
  }),
  expectedRateRange: z.string().optional(),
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
