import { methodNotAllowed } from "@/lib/apiValidation";
import { listCreators } from "@/lib/admin/queries";
import { handleAdminCsvExport } from "@/lib/admin/routeHelpers";
import { creatorsQuerySchema } from "@/lib/admin/schemas";

const CREATOR_CSV_HEADERS = [
  "ID",
  "Created At",
  "Full Name",
  "Email",
  "Phone",
  "City",
  "Gender",
  "Age Range",
  "Instagram Handle",
  "YouTube Link",
  "Other Links",
  "Follower Range",
  "Average Engagement",
  "Languages",
  "Niches",
  "Collaboration Type",
  "Expected Rate",
  "Previous Collaborations",
  "Consent",
  "Consent At",
  "Status",
  "Notes",
];

export async function GET(request: Request) {
  return handleAdminCsvExport(
    request,
    creatorsQuerySchema,
    listCreators,
    "brandly-creators",
    CREATOR_CSV_HEADERS,
    (row) => [
      row.id,
      row.created_at,
      row.full_name,
      row.email,
      row.phone,
      row.city,
      row.gender ?? "",
      row.age_range,
      row.instagram_handle,
      row.youtube_link ?? "",
      row.other_links ?? "",
      row.follower_range,
      row.avg_engagement ?? "",
      row.languages,
      row.niches,
      row.collab_type,
      row.expected_rate ?? "",
      row.previous_collabs ?? "",
      row.consent,
      row.consent_at,
      row.status,
      row.notes ?? "",
    ],
    "creators"
  );
}

export async function POST() {
  return methodNotAllowed("GET");
}
export async function PUT() {
  return methodNotAllowed("GET");
}
export async function PATCH() {
  return methodNotAllowed("GET");
}
export async function DELETE() {
  return methodNotAllowed("GET");
}
export async function OPTIONS() {
  return methodNotAllowed("GET");
}
export async function HEAD() {
  return methodNotAllowed("GET");
}
