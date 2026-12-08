import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminPageSession } from "@/lib/admin/auth";
import {
  buildQueryInputFromSearchParams,
  listBrandEnquiries,
} from "@/lib/admin/queries";
import { brandsQuerySchema, uuidSchema } from "@/lib/admin/schemas";
import { BrandsManager } from "@/components/admin/BrandsManager";

export const metadata: Metadata = {
  title: "Brand Enquiries",
  robots: { index: false, follow: false, nocache: true },
};

async function BrandsLoader({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPageSession();
  const raw = await searchParams;
  const parsedFilters =
    buildQueryInputFromSearchParams(raw, brandsQuerySchema) ??
    brandsQuerySchema.parse({});

  const selectedRaw = typeof raw.selected === "string" ? raw.selected : undefined;
  const selectedId =
    selectedRaw && uuidSchema.safeParse(selectedRaw).success
      ? selectedRaw
      : undefined;

  const data = await listBrandEnquiries(parsedFilters);
  return (
    <BrandsManager
      data={data}
      filters={parsedFilters}
      selectedIdFromUrl={selectedId}
    />
  );
}

export default function AdminBrandsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense
      fallback={
        <div className="h-96 animate-pulse rounded-2xl border border-border-warm bg-surface dark:border-[#22304A] dark:bg-[#131C2E]" />
      }
    >
      <BrandsLoader searchParams={searchParams} />
    </Suspense>
  );
}
