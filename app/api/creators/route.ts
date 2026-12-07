import { creatorSchema } from "@/lib/validations/creator";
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
      creatorSchema,
      "creators"
    );
    if ("errorResponse" in result) {
      return result.errorResponse;
    }

    const referenceId = generateReferenceId("CR");

    // =========================================================================
    // TODO: CONNECT DATABASE HERE (use parameterized queries / official SDKs)
    // Examples:
    //   - Supabase (server-only key): await supabase.from("creators").insert({ ...result.data, reference_id: referenceId })
    //   - Google Sheets: pass `result.sheetSafeData` (formula-injection escaped)
    // Do NOT log PII (names, emails, phones, social handles) in server logs.
    // =========================================================================
    void result.sheetSafeData;
    console.info("[/api/creators] Validated submission received", { referenceId });

    return apiSuccessResponse(referenceId, "Creator application received.");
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
