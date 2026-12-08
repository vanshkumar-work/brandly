import { methodNotAllowed } from "@/lib/apiValidation";
import { listBrandEnquiries } from "@/lib/admin/queries";
import { handleAdminCsvExport } from "@/lib/admin/routeHelpers";
import { brandsQuerySchema } from "@/lib/admin/schemas";

const BRAND_CSV_HEADERS = [
  "ID",
  "Created At",
  "Company Name",
  "Contact Person",
  "Email",
  "Phone",
  "Budget Range",
  "Preferred Platforms",
  "Message",
  "Status",
  "Notes",
];

export async function GET(request: Request) {
  return handleAdminCsvExport(
    request,
    brandsQuerySchema,
    listBrandEnquiries,
    "brandly-brand-enquiries",
    BRAND_CSV_HEADERS,
    (row) => [
      row.id,
      row.created_at,
      row.company_name,
      row.contact_person,
      row.email,
      row.phone,
      row.budget_range,
      row.preferred_platforms,
      row.message,
      row.status,
      row.notes ?? "",
    ],
    "brand enquiries"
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
