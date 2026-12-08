import "server-only";
import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import {
  apiJsonResponse,
  apiServerErrorResponse,
  readBoundedJson,
  verifyJsonContentType,
} from "@/lib/apiValidation";
import { requireAdminApiSession } from "@/lib/admin/auth";
import {
  bulkUpdateAdminStatus,
  deleteAdminRecord,
  updateAdminRecord,
  type AdminTableName,
  type PaginatedResult,
} from "@/lib/admin/queries";
import { uuidSchema } from "@/lib/admin/schemas";
import { buildCsvDocument } from "@/lib/sanitize";

function parseSearchParamsWithSchema<T>(
  request: Request,
  schema: ZodType<T>
): { data: T } | { errorResponse: NextResponse } {
  const url = new URL(request.url);
  const raw: Record<string, string> = {};
  for (const [key, value] of url.searchParams.entries()) {
    raw[key] = value;
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      errorResponse: apiJsonResponse(
        { success: false, error: "Invalid query parameters." },
        400
      ),
    };
  }
  return { data: parsed.data };
}

export async function handleAdminList<TQuery, TRow>(
  request: Request,
  querySchema: ZodType<TQuery>,
  fetcher: (filters: TQuery) => Promise<PaginatedResult<TRow>>
): Promise<NextResponse> {
  try {
    const auth = await requireAdminApiSession(request);
    if ("errorResponse" in auth) {
      return auth.errorResponse;
    }

    const queryResult = parseSearchParamsWithSchema(request, querySchema);
    if ("errorResponse" in queryResult) {
      return queryResult.errorResponse;
    }

    const data = await fetcher(queryResult.data);
    return apiJsonResponse({ success: true, ...data }, 200);
  } catch {
    console.error("[admin] List query failed", { code: "DB_QUERY_ERROR" });
    return apiServerErrorResponse();
  }
}

export async function handleAdminPatch(
  request: Request,
  idPromise: Promise<{ id: string }>,
  bodySchema: ZodType<{ status?: string; notes?: string | null }>,
  table: AdminTableName,
  resourceLabel: string
): Promise<NextResponse> {
  try {
    const auth = await requireAdminApiSession(request, { requireOrigin: true });
    if ("errorResponse" in auth) {
      return auth.errorResponse;
    }

    const ctError = verifyJsonContentType(request);
    if (ctError) return ctError;

    const { id } = await idPromise;
    const validId = uuidSchema.safeParse(id);
    if (!validId.success) {
      return apiJsonResponse({ success: false, error: "Invalid record id." }, 400);
    }

    const rawBody = await readBoundedJson(request);
    if ("errorResponse" in rawBody) return rawBody.errorResponse;

    const parsed = bodySchema.safeParse(rawBody.body);
    if (!parsed.success) {
      return apiJsonResponse(
        { success: false, error: "Invalid update payload." },
        400
      );
    }

    const updated = await updateAdminRecord(table, validId.data, parsed.data);
    if (!updated.ok) {
      return apiJsonResponse({ success: false, error: "Record not found." }, 404);
    }

    const action =
      parsed.data.status !== undefined && parsed.data.notes !== undefined
        ? "status and notes updated"
        : parsed.data.status !== undefined
          ? "status updated"
          : "notes updated";
    console.info(`[admin] ${action}: ${resourceLabel} ${validId.data}`);

    return apiJsonResponse({ success: true }, 200);
  } catch {
    console.error(`[admin] Update failed: ${resourceLabel}`, {
      code: "DB_UPDATE_ERROR",
    });
    return apiServerErrorResponse();
  }
}

export async function handleAdminDelete(
  request: Request,
  idPromise: Promise<{ id: string }>,
  table: AdminTableName,
  resourceLabel: string
): Promise<NextResponse> {
  try {
    const auth = await requireAdminApiSession(request, { requireOrigin: true });
    if ("errorResponse" in auth) {
      return auth.errorResponse;
    }

    const { id } = await idPromise;
    const validId = uuidSchema.safeParse(id);
    if (!validId.success) {
      return apiJsonResponse({ success: false, error: "Invalid record id." }, 400);
    }

    const deleted = await deleteAdminRecord(table, validId.data);
    if (!deleted.ok) {
      return apiJsonResponse({ success: false, error: "Record not found." }, 404);
    }

    console.info(`[admin] deleted: ${resourceLabel} ${validId.data}`);
    return apiJsonResponse({ success: true }, 200);
  } catch {
    console.error(`[admin] Delete failed: ${resourceLabel}`, {
      code: "DB_DELETE_ERROR",
    });
    return apiServerErrorResponse();
  }
}

export async function handleAdminBulkStatus(
  request: Request,
  bodySchema: ZodType<{ ids: string[]; status: string }>,
  table: AdminTableName,
  resourceLabel: string
): Promise<NextResponse> {
  try {
    const auth = await requireAdminApiSession(request, { requireOrigin: true });
    if ("errorResponse" in auth) {
      return auth.errorResponse;
    }

    const ctError = verifyJsonContentType(request);
    if (ctError) return ctError;

    const rawBody = await readBoundedJson(request);
    if ("errorResponse" in rawBody) return rawBody.errorResponse;

    const parsed = bodySchema.safeParse(rawBody.body);
    if (!parsed.success) {
      return apiJsonResponse(
        { success: false, error: "Invalid bulk update payload." },
        400
      );
    }

    const updatedCount = await bulkUpdateAdminStatus(
      table,
      parsed.data.ids,
      parsed.data.status
    );
    console.info(
      `[admin] bulk status updated: ${resourceLabel} count=${updatedCount}`
    );

    return apiJsonResponse({ success: true, updatedCount }, 200);
  } catch {
    console.error(`[admin] Bulk update failed: ${resourceLabel}`, {
      code: "DB_BULK_UPDATE_ERROR",
    });
    return apiServerErrorResponse();
  }
}

export async function handleAdminCsvExport<TQuery, TRow>(
  request: Request,
  querySchema: ZodType<TQuery>,
  fetcher: (
    filters: TQuery,
    options: { forExport?: boolean }
  ) => Promise<PaginatedResult<TRow>>,
  filenamePrefix: string,
  headers: string[],
  mapRow: (row: TRow) => unknown[],
  resourceLabel: string
): Promise<NextResponse> {
  try {
    const auth = await requireAdminApiSession(request);
    if ("errorResponse" in auth) {
      return auth.errorResponse;
    }

    const queryResult = parseSearchParamsWithSchema(request, querySchema);
    if ("errorResponse" in queryResult) {
      return queryResult.errorResponse;
    }

    const result = await fetcher(queryResult.data, { forExport: true });
    const csvContent = buildCsvDocument(headers, result.items.map(mapRow));
    const dateStamp = new Date().toISOString().slice(0, 10);
    const filename = `${filenamePrefix}-${dateStamp}.csv`;

    console.info(
      `[admin] exported csv: ${resourceLabel} count=${result.items.length}`
    );

    return new NextResponse(Buffer.from(csvContent, "utf8"), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch {
    console.error(`[admin] CSV export failed: ${resourceLabel}`, {
      code: "CSV_EXPORT_ERROR",
    });
    return apiServerErrorResponse();
  }
}
