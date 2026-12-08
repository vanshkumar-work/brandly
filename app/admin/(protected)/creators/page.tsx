import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminPageSession } from "@/lib/admin/auth";
import {
  buildQueryInputFromSearchParams,
  listCreators,
} from "@/lib/admin/queries";
import { creatorsQuerySchema, uuidSchema } from "@/lib/admin/schemas";
import { CreatorsManager } from "@/components/admin/CreatorsManager";

export const metadata: Metadata = {
  title: "Creators",
  robots: { index: false, follow: false, nocache: true },
};

async function CreatorsLoader({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPageSession();
  const raw = await searchParams;
  const parsedFilters =
    buildQueryInputFromSearchParams(raw, creatorsQuerySchema) ??
    creatorsQuerySchema.parse({});

  const selectedRaw = typeof raw.selected === "string" ? raw.selected : undefined;
  const selectedId =
    selectedRaw && uuidSchema.safeParse(selectedRaw).success
      ? selectedRaw
      : undefined;

  const data = await listCreators(parsedFilters);
  return (
    <CreatorsManager
      data={data}
      filters={parsedFilters}
      selectedIdFromUrl={selectedId}
    />
  );
}

export default function AdminCreatorsPage({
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
      <CreatorsLoader searchParams={searchParams} />
    </Suspense>
  );
}
