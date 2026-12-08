import { methodNotAllowed } from "@/lib/apiValidation";
import { handleAdminBulkStatus } from "@/lib/admin/routeHelpers";
import { contactBulkStatusSchema } from "@/lib/admin/schemas";

export async function PATCH(request: Request) {
  return handleAdminBulkStatus(
    request,
    contactBulkStatusSchema,
    "contact_messages",
    "contact messages"
  );
}

export async function GET() {
  return methodNotAllowed("PATCH");
}
export async function POST() {
  return methodNotAllowed("PATCH");
}
export async function PUT() {
  return methodNotAllowed("PATCH");
}
export async function DELETE() {
  return methodNotAllowed("PATCH");
}
export async function OPTIONS() {
  return methodNotAllowed("PATCH");
}
export async function HEAD() {
  return methodNotAllowed("PATCH");
}
