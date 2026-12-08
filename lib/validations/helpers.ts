import { z } from "zod";

/**
 * Validates that a string exactly matches one of the allowed enum values while
 * preserving `string` inference for React Hook Form empty default values.
 */
export function requiredOption(
  options: readonly string[],
  message: string
) {
  return z
    .string()
    .min(1, message)
    .refine((val) => options.includes(val), { message });
}

/**
 * Validates that an optional string is empty/null/undefined or matches an allowed enum value.
 */
export function optionalOption(
  options: readonly string[],
  message: string = "Invalid selection."
) {
  return z
    .string()
    .refine((val) => !val || options.includes(val), { message })
    .nullish();
}

/**
 * Validates a non-empty array whose every element belongs to the allowed enum list.
 */
export function requiredOptionArray(
  options: readonly string[],
  minMessage: string
) {
  return z
    .array(
      z.string().refine((val) => options.includes(val), {
        message: "Invalid selection.",
      })
    )
    .min(1, minMessage)
    .max(options.length, "Too many options selected.")
    .refine((arr) => new Set(arr).size === arr.length, {
      message: "Duplicate selections are not allowed.",
    });
}
