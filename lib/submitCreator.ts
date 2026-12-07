import type { CreatorFormValues } from "@/lib/validations/creator";
import {
  postFormPayload,
  type ApiSuccessResponse,
  type SubmissionSecurityMeta,
} from "@/lib/apiClient";

/**
 * Single submission entry point for Creator Registration (/join).
 * Posts validated creator application data to the /api/creators route.
 */
export async function submitCreatorForm(
  data: CreatorFormValues,
  meta: SubmissionSecurityMeta
): Promise<ApiSuccessResponse> {
  return postFormPayload("/api/creators", data, meta);
}
