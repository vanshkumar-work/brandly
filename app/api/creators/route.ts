import { creatorSchema } from "@/lib/validations/creator";
import {
  apiConflictResponse,
  apiServerErrorResponse,
  apiSuccessResponse,
  formatDbReferenceId,
  methodNotAllowed,
  parseAndValidateRequest,
} from "@/lib/apiValidation";
import { sendSubmissionNotification } from "@/lib/notifyEmail";
import {
  normalizeAndSanitizePhone,
  normalizeOptionalHttpUrl,
  sanitizeOptionalField,
  sanitizeSpreadsheetCell,
} from "@/lib/sanitize";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

export async function POST(request: Request) {
  try {
    const result = await parseAndValidateRequest(
      request,
      creatorSchema,
      "creators"
    );
    if ("earlyResponse" in result) {
      return result.earlyResponse;
    }

    const payload = result.data;
    const nowIso = new Date().toISOString();
    const safeFullName = sanitizeSpreadsheetCell(payload.fullName);

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("creators")
      .insert({
        full_name: safeFullName,
        email: sanitizeSpreadsheetCell(payload.email.toLowerCase()),
        phone: normalizeAndSanitizePhone(payload.phone),
        city: sanitizeSpreadsheetCell(payload.city),
        gender: sanitizeOptionalField(payload.gender),
        age_range: payload.ageRange,
        instagram_handle: sanitizeSpreadsheetCell(payload.instagramHandle),
        youtube_link: normalizeOptionalHttpUrl(payload.youtubeLink),
        other_links: sanitizeOptionalField(payload.otherPlatformLinks),
        follower_range: payload.followerRange,
        avg_engagement: sanitizeOptionalField(payload.averageEngagement),
        languages: payload.languages.map(sanitizeSpreadsheetCell),
        niches: payload.niches.map(sanitizeSpreadsheetCell),
        collab_type: payload.collaborationType,
        expected_rate: sanitizeOptionalField(payload.expectedRateRange),
        previous_collabs: sanitizeOptionalField(payload.previousCollaborations),
        consent: payload.consent,
        consent_at: nowIso,
      })
      .select("id")
      .single();

    if (error) {
      if (error.code === "23505") {
        return apiConflictResponse("You have already registered with us");
      }
      console.error("[/api/creators] Database write failed", {
        code: error.code ?? "DB_ERROR",
      });
      return apiServerErrorResponse();
    }

    const referenceId = formatDbReferenceId("CR", data?.id);

    await sendSubmissionNotification({
      submissionType: "Creator Application",
      submitterName: safeFullName,
      submittedAt: nowIso,
      referenceId,
    });

    return apiSuccessResponse(referenceId, "Creator application received.");
  } catch {
    console.error("[/api/creators] Request handler failed", {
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
