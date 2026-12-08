import { brandEnquirySchema } from "@/lib/validations/brand";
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
      brandEnquirySchema,
      "brands"
    );
    if ("earlyResponse" in result) {
      return result.earlyResponse;
    }

    const payload = result.data;
    const nowIso = new Date().toISOString();
    const safeCompany = sanitizeSpreadsheetCell(payload.companyName);
    const safeContact = sanitizeSpreadsheetCell(payload.contactPerson);

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("brand_enquiries")
      .insert({
        company_name: safeCompany,
        contact_person: safeContact,
        email: sanitizeSpreadsheetCell(payload.email.toLowerCase()),
        phone: normalizeAndSanitizePhone(payload.phone),
        budget_range: payload.budgetRange,
        preferred_platforms: payload.preferredPlatforms.map(sanitizeSpreadsheetCell),
        message: sanitizeSpreadsheetCell(payload.message),
      })
      .select("id")
      .single();

    if (error) {
      console.error("[/api/brands] Database write failed", {
        code: error.code ?? "DB_ERROR",
      });
      return apiServerErrorResponse();
    }

    const referenceId = formatDbReferenceId("BR", data?.id);

    await sendSubmissionNotification({
      submissionType: "Brand Enquiry",
      submitterName: `${safeContact} (${safeCompany})`,
      submittedAt: nowIso,
      referenceId,
    });

    return apiSuccessResponse(referenceId, "Brand enquiry received.");
  } catch {
    console.error("[/api/brands] Request handler failed", {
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
