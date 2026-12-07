import { brandEnquirySchema } from "@/lib/validations/brand";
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
      brandEnquirySchema,
      "brands"
    );
    if ("errorResponse" in result) {
      return result.errorResponse;
    }

    const referenceId = generateReferenceId("BR");

    // =========================================================================
    // TODO: CONNECT DATABASE / CRM HERE (use parameterized queries / official SDKs)
    // Examples:
    //   - Supabase (server-only key): await supabase.from("brand_enquiries").insert({ ...result.data, reference_id: referenceId })
    //   - Google Sheets: pass `result.sheetSafeData` (formula-injection escaped)
    // Do NOT log PII (names, emails, phones, handles) in server logs.
    // =========================================================================
    void result.sheetSafeData;
    console.info("[/api/brands] Validated submission received", { referenceId });

    return apiSuccessResponse(referenceId, "Brand enquiry received.");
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
