import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminPageSession } from "@/lib/admin/auth";
import {
  buildQueryInputFromSearchParams,
  listContactMessages,
} from "@/lib/admin/queries";
import { contactQuerySchema, uuidSchema } from "@/lib/admin/schemas";
import { ContactManager } from "@/components/admin/ContactManager";

export const metadata: Metadata = {
  title: "Contact Messages",
  robots: { index: false, follow: false, nocache: true },
};

async function ContactLoader({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPageSession();
  const raw = await searchParams;
  const parsedFilters =
    buildQueryInputFromSearchParams(raw, contactQuerySchema) ??
    contactQuerySchema.parse({});

  const selectedRaw = typeof raw.selected === "string" ? raw.selected : undefined;
  const selectedId =
    selectedRaw && uuidSchema.safeParse(selectedRaw).success
      ? selectedRaw
      : undefined;

  const data = await listContactMessages(parsedFilters);
  return (
    <ContactManager
      data={data}
      filters={parsedFilters}
      selectedIdFromUrl={selectedId}
    />
  );
}

export default function AdminContactPage({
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
      <ContactLoader searchParams={searchParams} />
    </Suspense>
  );
}
