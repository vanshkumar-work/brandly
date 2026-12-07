import { contactSchema } from "@/lib/validations/contact";
import {
  apiServerErrorResponse,
  apiSuccessResponse,
  generateReferenceId,
  methodNotAllowed,
  parseAndValidateRequest,
} from "@/lib/apiValidation";

export async function POST(request: Request) {
  try {
    const result = await parseAndValidateRequest(
      request,
      contactSchema,
      "contact"
    );
    if ("errorResponse" in result) {
      return result.errorResponse;
    }

    const referenceId = generateReferenceId("CT");

    // =========================================================================
    // TODO: CONNECT DATABASE OR EMAIL DISPATCHER HERE (server-only env vars)
    // Examples:
    //   - Resend / Nodemailer email forward to hello@brandly...
    //   - Google Sheets: pass `result.sheetSafeData` (formula-injection escaped)
    // Do NOT log PII (names, emails, phones) in server logs.
    // =========================================================================
    void result.sheetSafeData;
    console.info("[/api/contact] Validated submission received", { referenceId });

    return apiSuccessResponse(referenceId, "Message received.");
  } catch {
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
