import { z } from "zod";
import {
  COLLABORATION_TYPE_OPTIONS,
  FOLLOWER_RANGE_OPTIONS,
  NICHE_OPTIONS,
} from "@/lib/validations/creator";

export const CREATOR_STATUS_OPTIONS = [
  "new",
  "contacted",
  "shortlisted",
  "rejected",
] as const;

export const BRAND_STATUS_OPTIONS = [
  "new",
  "contacted",
  "shortlisted",
  "rejected",
] as const;

export const CONTACT_STATUS_OPTIONS = ["new", "read", "replied"] as const;

export type CreatorStatus = (typeof CREATOR_STATUS_OPTIONS)[number];
export type BrandStatus = (typeof BRAND_STATUS_OPTIONS)[number];
export type ContactStatus = (typeof CONTACT_STATUS_OPTIONS)[number];

export const CREATOR_SORT_FIELDS = [
  "created_at",
  "full_name",
  "follower_range",
] as const;
export const BRAND_SORT_FIELDS = ["created_at", "company_name"] as const;
export const CONTACT_SORT_FIELDS = ["created_at", "name"] as const;
export const SORT_DIR_OPTIONS = ["asc", "desc"] as const;

export const adminLoginSchema = z.strictObject({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(254),
  password: z
    .string()
    .min(1, "Please enter your password.")
    .max(200, "Invalid password length."),
});

export const uuidSchema = z.string().uuid("Invalid record identifier.");

const dateParamSchema = z
  .string()
  .trim()
  .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), {
    message: "Invalid date format.",
  })
  .optional()
  .default("");

const optionalIdsCsvSchema = z
  .string()
  .trim()
  .max(4000)
  .optional()
  .default("")
  .transform((val) =>
    val
      ? val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : []
  )
  .refine(
    (arr) => arr.length <= 100 && arr.every((id) => uuidSchema.safeParse(id).success),
    { message: "Invalid selected record IDs." }
  );

export const creatorsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
  q: z.string().trim().max(100).optional().default(""),
  status: z
    .enum(CREATOR_STATUS_OPTIONS)
    .or(z.literal(""))
    .optional()
    .default(""),
  collabType: z
    .enum(COLLABORATION_TYPE_OPTIONS)
    .or(z.literal(""))
    .optional()
    .default(""),
  niche: z.enum(NICHE_OPTIONS).or(z.literal("")).optional().default(""),
  followerRange: z
    .enum(FOLLOWER_RANGE_OPTIONS)
    .or(z.literal(""))
    .optional()
    .default(""),
  city: z.string().trim().max(80).optional().default(""),
  from: dateParamSchema,
  to: dateParamSchema,
  sortBy: z.enum(CREATOR_SORT_FIELDS).optional().default("created_at"),
  sortDir: z.enum(SORT_DIR_OPTIONS).optional().default("desc"),
  ids: optionalIdsCsvSchema,
});

export const brandsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
  q: z.string().trim().max(100).optional().default(""),
  status: z
    .enum(BRAND_STATUS_OPTIONS)
    .or(z.literal(""))
    .optional()
    .default(""),
  from: dateParamSchema,
  to: dateParamSchema,
  sortBy: z.enum(BRAND_SORT_FIELDS).optional().default("created_at"),
  sortDir: z.enum(SORT_DIR_OPTIONS).optional().default("desc"),
  ids: optionalIdsCsvSchema,
});

export const contactQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
  q: z.string().trim().max(100).optional().default(""),
  status: z
    .enum(CONTACT_STATUS_OPTIONS)
    .or(z.literal(""))
    .optional()
    .default(""),
  from: dateParamSchema,
  to: dateParamSchema,
  sortBy: z.enum(CONTACT_SORT_FIELDS).optional().default("created_at"),
  sortDir: z.enum(SORT_DIR_OPTIONS).optional().default("desc"),
  ids: optionalIdsCsvSchema,
});

export function createPatchBodySchema<
  const TStatuses extends readonly [string, ...string[]],
>(statuses: TStatuses) {
  return z
    .strictObject({
      status: z.enum(statuses).optional(),
      notes: z
        .string()
        .trim()
        .max(2000, "Notes must be under 2,000 characters.")
        .nullish(),
    })
    .refine(
      (val) => val.status !== undefined || val.notes !== undefined,
      "At least one field (status or notes) is required."
    );
}

export function createBulkStatusSchema<
  const TStatuses extends readonly [string, ...string[]],
>(statuses: TStatuses) {
  return z.strictObject({
    ids: z
      .array(uuidSchema)
      .min(1, "Select at least one record.")
      .max(100, "At most 100 records can be updated at once."),
    status: z.enum(statuses),
  });
}

export const creatorPatchSchema = createPatchBodySchema(CREATOR_STATUS_OPTIONS);
export const brandPatchSchema = createPatchBodySchema(BRAND_STATUS_OPTIONS);
export const contactPatchSchema = createPatchBodySchema(CONTACT_STATUS_OPTIONS);

export const creatorBulkStatusSchema = createBulkStatusSchema(
  CREATOR_STATUS_OPTIONS
);
export const brandBulkStatusSchema = createBulkStatusSchema(BRAND_STATUS_OPTIONS);
export const contactBulkStatusSchema = createBulkStatusSchema(
  CONTACT_STATUS_OPTIONS
);

export type CreatorsQueryInput = z.infer<typeof creatorsQuerySchema>;
export type BrandsQueryInput = z.infer<typeof brandsQuerySchema>;
export type ContactQueryInput = z.infer<typeof contactQuerySchema>;
