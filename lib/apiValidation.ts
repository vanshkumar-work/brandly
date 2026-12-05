import { NextResponse } from "next/server";
import type { ZodType } from "zod";

export async function parseAndValidateRequest<T>(
  request: Request,
  schema: ZodType<T>
): Promise<{ data: T } | { errorResponse: NextResponse }> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return {
      errorResponse: NextResponse.json(
        { success: false, error: "Invalid JSON payload." },
        { status: 400 }
      ),
    };
  }

  const parsed = schema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      errorResponse: NextResponse.json(
        {
          success: false,
          error: firstIssue?.message ?? "Validation failed.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      ),
    };
  }

  return { data: parsed.data };
}

export function generateReferenceId(prefix: string): string {
  const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${timePart}${randomPart}`;
}
