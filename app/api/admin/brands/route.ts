import { methodNotAllowed } from "@/lib/apiValidation";
import { listBrandEnquiries } from "@/lib/admin/queries";
import { handleAdminList } from "@/lib/admin/routeHelpers";
import { brandsQuerySchema } from "@/lib/admin/schemas";

export async function GET(request: Request) {
  return handleAdminList(request, brandsQuerySchema, listBrandEnquiries);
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
