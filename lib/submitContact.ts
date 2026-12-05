import type { ContactFormValues } from "@/lib/validations/contact";
import { postFormPayload, type ApiSuccessResponse } from "@/lib/apiClient";

/**
 * Submission entry point for Contact page (/contact).
 * Posts validated inquiry data to the /api/contact route.
 */
export async function submitContactForm(
  data: ContactFormValues
): Promise<ApiSuccessResponse> {
  return postFormPayload("/api/contact", data);
}
