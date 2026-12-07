export interface ApiSuccessResponse {
  success: true;
  referenceId: string;
  message: string;
}

export interface SubmissionSecurityMeta {
  website?: string;
  formStartedAt: number;
  turnstileToken?: string;
}

export async function postFormPayload<TPayload extends Record<string, unknown>>(
  endpoint: string,
  payload: TPayload,
  meta: SubmissionSecurityMeta
): Promise<ApiSuccessResponse> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      website: meta.website ?? "",
      formStartedAt: meta.formStartedAt,
      ...(meta.turnstileToken ? { turnstileToken: meta.turnstileToken } : {}),
    }),
  });

  const body = (await response.json().catch(() => null)) as
    | ApiSuccessResponse
    | { error?: string }
    | null;

  if (!response.ok || !body || !("success" in body) || !body.success) {
    const errorMessage =
      body && "error" in body && typeof body.error === "string"
        ? body.error
        : "Something went wrong while submitting. Please try again.";
    throw new Error(errorMessage);
  }

  return body;
}
