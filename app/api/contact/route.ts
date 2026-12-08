import { contactSchema } from "@/lib/validations/contact";
import {
  apiServerErrorResponse,
  apiSuccessResponse,
  formatDbReferenceId,
  methodNotAllowed,
  parseAndValidateRequest,
} from "@/lib/apiValidation";
import { sendSubmissionNotification } from "@/lib/notifyEmail";
import {
  normalizeAndSanitizePhone,
  sanitizeSpreadsheetCell,
} from "@/lib/sanitize";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

export async function POST(request: Request) {
  try {
    const result = await parseAndValidateRequest(
      request,
      contactSchema,
      "contact"
    );
    if ("earlyResponse" in result) {
      return result.earlyResponse;
    }

    const payload = result.data;
    const nowIso = new Date().toISOString();
    const safeName = sanitizeSpreadsheetCell(payload.name);
    const cleanedPhone = payload.phone
      ? normalizeAndSanitizePhone(payload.phone)
      : "";

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("contact_messages")
      .insert({
        name: safeName,
        email: sanitizeSpreadsheetCell(payload.email.toLowerCase()),
        phone: cleanedPhone || null,
        subject: sanitizeSpreadsheetCell(payload.subject),
        message: sanitizeSpreadsheetCell(payload.message),
      })
      .select("id")
      .single();

    if (error) {
      console.error("[/api/contact] Database write failed", {
        code: error.code ?? "DB_ERROR",
      });
      return apiServerErrorResponse();
    }

    const referenceId = formatDbReferenceId("CT", data?.id);

    await sendSubmissionNotification({
      submissionType: "Contact Message",
      submitterName: safeName,
      submittedAt: nowIso,
      referenceId,
    });

    return apiSuccessResponse(referenceId, "Message received.");
  } catch {
    console.error("[/api/contact] Request handler failed", {
      code: "UNEXPECTED_ERROR",
    });
    return apiServerErrorResponse();
  }
}

export async function GET() {
  return methodNotAllowed();
}
export async function PUT() {
  return methodNotAllowed();
}
export async function PATCH() {
  return methodNotAllowed();
}
export async function DELETE() {
  return methodNotAllowed();
}
export async function OPTIONS() {
  return methodNotAllowed();
}
export async function HEAD() {
  return methodNotAllowed();
}
