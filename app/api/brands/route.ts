import { NextResponse } from "next/server";
import { brandEnquirySchema } from "@/lib/validations/brand";
import {
  generateReferenceId,
  parseAndValidateRequest,
} from "@/lib/apiValidation";

export async function POST(request: Request) {
  const result = await parseAndValidateRequest(request, brandEnquirySchema);
  if ("errorResponse" in result) {
    return result.errorResponse;
  }

  const payload = result.data;
  const referenceId = generateReferenceId("BR");

  // =========================================================================
  // TODO: CONNECT DATABASE / CRM HERE (No database wired in this UI phase)
  // Examples:
  //   - Supabase: await supabase.from("brand_enquiries").insert({ ...payload, reference_id: referenceId })
  //   - Firebase: await adminDb.collection("brand_enquiries").doc(referenceId).set(payload)
  //   - Google Sheets / Slack / Email notification
  // =========================================================================
  console.info("[Stub /api/brands] Validated brand enquiry:", {
    referenceId,
    companyName: payload.companyName,
    budgetRange: payload.budgetRange,
  });

  return NextResponse.json(
    {
      success: true,
      referenceId,
      message: "Brand enquiry received.",
    },
    { status: 201 }
  );
}
