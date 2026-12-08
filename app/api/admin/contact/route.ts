import { methodNotAllowed } from "@/lib/apiValidation";
import { listContactMessages } from "@/lib/admin/queries";
import { handleAdminList } from "@/lib/admin/routeHelpers";
import { contactQuerySchema } from "@/lib/admin/schemas";

export async function GET(request: Request) {
  return handleAdminList(request, contactQuerySchema, listContactMessages);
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
