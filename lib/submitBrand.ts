import type { BrandEnquiryValues } from "@/lib/validations/brand";
import {
  postFormPayload,
  type ApiSuccessResponse,
  type SubmissionSecurityMeta,
} from "@/lib/apiClient";

/**
 * Submission entry point for Brand Partnership Enquiry (/brands).
 * Posts validated brand brief data to the /api/brands route.
 */
export async function submitBrandEnquiry(
  data: BrandEnquiryValues,
  meta: SubmissionSecurityMeta
): Promise<ApiSuccessResponse> {
  return postFormPayload("/api/brands", data, meta);
}
