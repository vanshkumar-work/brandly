import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";
import {
  generateReferenceId,
  parseAndValidateRequest,
} from "@/lib/apiValidation";

export async function POST(request: Request) {
  const result = await parseAndValidateRequest(request, contactSchema);
  if ("errorResponse" in result) {
    return result.errorResponse;
  }

  const payload = result.data;
  const referenceId = generateReferenceId("CT");

  // =========================================================================
  // TODO: CONNECT DATABASE OR EMAIL DISPATCHER HERE
  // Examples:
  //   - Resend / Nodemailer email forward to hello@brandly...
  //   - Supabase / Firebase / Google Sheets lead log
  // =========================================================================
  console.info("[Stub /api/contact] Validated contact message:", {
    referenceId,
    name: payload.name,
    subject: payload.subject,
  });

  return NextResponse.json(
    {
      success: true,
      referenceId,
      message: "Message received.",
    },
    { status: 201 }
  );
}
