import { methodNotAllowed } from "@/lib/apiValidation";
import { listContactMessages } from "@/lib/admin/queries";
import { handleAdminCsvExport } from "@/lib/admin/routeHelpers";
import { contactQuerySchema } from "@/lib/admin/schemas";

const CONTACT_CSV_HEADERS = [
  "ID",
  "Created At",
  "Name",
  "Email",
  "Phone",
  "Subject",
  "Message",
  "Status",
  "Notes",
];

export async function GET(request: Request) {
  return handleAdminCsvExport(
    request,
    contactQuerySchema,
    listContactMessages,
    "brandly-contact-messages",
    CONTACT_CSV_HEADERS,
    (row) => [
      row.id,
      row.created_at,
      row.name,
      row.email,
      row.phone ?? "",
      row.subject,
      row.message,
      row.status,
      row.notes ?? "",
    ],
    "contact messages"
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
