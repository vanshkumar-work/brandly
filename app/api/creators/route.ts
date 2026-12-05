import { NextResponse } from "next/server";
import { creatorSchema } from "@/lib/validations/creator";
import {
  generateReferenceId,
  parseAndValidateRequest,
} from "@/lib/apiValidation";

export async function POST(request: Request) {
  const result = await parseAndValidateRequest(request, creatorSchema);
  if ("errorResponse" in result) {
    return result.errorResponse;
  }

  const payload = result.data;
  const referenceId = generateReferenceId("CR");

  // =========================================================================
  // TODO: CONNECT DATABASE HERE (No database wired in this UI phase)
  // Examples:
  //   - Supabase: await supabase.from("creators").insert({ ...payload, reference_id: referenceId })
  //   - Firebase: await adminDb.collection("creators").doc(referenceId).set(payload)
  //   - Google Sheets: await appendCreatorRow(referenceId, payload)
  // =========================================================================
  console.info("[Stub /api/creators] Validated creator submission:", {
    referenceId,
    fullName: payload.fullName,
    instagramHandle: payload.instagramHandle,
    collaborationType: payload.collaborationType,
    niches: payload.niches,
  });

  return NextResponse.json(
    {
      success: true,
      referenceId,
      message: "Creator application received.",
    },
    { status: 201 }
  );
}
