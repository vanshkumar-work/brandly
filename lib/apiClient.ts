export interface ApiSuccessResponse {
  success: true;
  referenceId: string;
  message: string;
}

export async function postFormPayload<TPayload>(
  endpoint: string,
  payload: TPayload
): Promise<ApiSuccessResponse> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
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
