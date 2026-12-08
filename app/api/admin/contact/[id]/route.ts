import { methodNotAllowed } from "@/lib/apiValidation";
import { handleAdminDelete, handleAdminPatch } from "@/lib/admin/routeHelpers";
import { contactPatchSchema } from "@/lib/admin/schemas";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  return handleAdminPatch(
    request,
    context.params,
    contactPatchSchema,
    "contact_messages",
    "contact message"
  );
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  return handleAdminDelete(
    request,
    context.params,
    "contact_messages",
    "contact message"
  );
}

export async function GET() {
  return methodNotAllowed("PATCH, DELETE");
}
export async function POST() {
  return methodNotAllowed("PATCH, DELETE");
}
export async function PUT() {
  return methodNotAllowed("PATCH, DELETE");
}
export async function OPTIONS() {
  return methodNotAllowed("PATCH, DELETE");
}
export async function HEAD() {
  return methodNotAllowed("PATCH, DELETE");
}
