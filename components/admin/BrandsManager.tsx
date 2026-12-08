"use client";

import { useState } from "react";
import { ArrowUpDown, Download, Mail, MessageCircle, Search, X } from "lucide-react";
import { buildAdminWhatsAppUrl, buildMailtoUrl } from "@/lib/admin/links";
import {
  BRAND_STATUS_OPTIONS,
  type BrandsQueryInput,
} from "@/lib/admin/schemas";
import type { BrandEnquiryRecord, PaginatedResult } from "@/lib/admin/queries";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { ToastBanner } from "@/components/admin/ToastBanner";
import { SubmissionDrawer } from "@/components/admin/SubmissionDrawer";
import { DetailFieldsGrid } from "@/components/admin/DetailFieldsGrid";
import { useAdminResourceTable } from "@/components/admin/useAdminResourceTable";

function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const inputCls =
  "min-h-10 w-full rounded-xl border border-border-strong bg-surface px-3 py-2 text-sm text-navy placeholder:text-slate-muted/70 focus:border-navy focus:outline-none dark:border-[#22304A] dark:bg-[#0F172A] dark:text-[#F1EEE9] dark:placeholder:text-[#7C8AA3] dark:focus:border-[#E08A6B]";

export function BrandsManager({
  data,
  filters,
  selectedIdFromUrl,
}: {
  data: PaginatedResult<BrandEnquiryRecord>;
  filters: BrandsQueryInput;
  selectedIdFromUrl?: string;
}) {
  const [searchDraft, setSearchDraft] = useState(filters.q);

  const table = useAdminResourceTable({
    basePath: "/admin/brands",
    apiPath: "/api/admin/brands",
    items: data.items,
    selectedIdFromUrl,
  });

  const currentParamMap: Record<string, string> = {
    page: String(filters.page),
    pageSize: String(filters.pageSize),
    q: filters.q,
    status: filters.status,
    from: filters.from,
    to: filters.to,
    sortBy: filters.sortBy,
    sortDir: filters.sortDir,
  };

  function toggleSort(column: BrandsQueryInput["sortBy"]) {
    const nextDir =
      filters.sortBy === column && filters.sortDir === "desc" ? "asc" : "desc";
    table.updateFilters(currentParamMap, { sortBy: column, sortDir: nextDir });
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    table.updateFilters(currentParamMap, { q: searchDraft.trim() });
  }

  function clearAllFilters() {
    setSearchDraft("");
    table.updateFilters({}, {});
  }

  const allSelectedOnPage =
    data.items.length > 0 &&
    data.items.every((item) => table.selectedIds.includes(item.id));

  const activeBrand = table.activeItem;
  const activeWaUrl = activeBrand
    ? buildAdminWhatsAppUrl(
        activeBrand.phone,
        `Hi ${activeBrand.contact_person}, following up on ${activeBrand.company_name}'s campaign enquiry with Brandly.`
      )
    : null;
  const activeEmailUrl = activeBrand
    ? buildMailtoUrl(
        activeBrand.email,
        `Brandly Campaign Enquiry — ${activeBrand.company_name}`
      )
    : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Brand Enquiries
          </h1>
          <p className="mt-0.5 text-sm text-slate-text">
            {data.total} {data.total === 1 ? "brand brief" : "brand briefs"}
          </p>
        </div>
        <a
          href={table.buildExportHref(currentParamMap, false)}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-surface-muted dark:border-[#22304A] dark:bg-[#131C2E] dark:text-[#F1EEE9] dark:hover:bg-[#1A2438]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Export CSV</span>
        </a>
      </div>

      <Card
        padding="sm"
        className="space-y-3 dark:border-[#22304A] dark:bg-[#131C2E]"
      >
        <form
          onSubmit={handleSearchSubmit}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          <div className="relative lg:col-span-2">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchDraft}
              onChange={(e) => setSearchDraft(e.target.value)}
              placeholder="Search company, contact, email, or phone..."
              aria-label="Search brand enquiries"
              className={`${inputCls} pl-9`}
            />
          </div>

          <select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(e) =>
              table.updateFilters(currentParamMap, { status: e.target.value })
            }
            className={inputCls}
          >
            <option value="">All statuses</option>
            {BRAND_STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                Status: {opt}
              </option>
            ))}
          </select>

          <input
            type="date"
            aria-label="Filter from date"
            value={filters.from}
            onChange={(e) =>
              table.updateFilters(currentParamMap, { from: e.target.value })
            }
            className={inputCls}
          />

          <div className="flex gap-2">
            <input
              type="date"
              aria-label="Filter to date"
              value={filters.to}
              onChange={(e) =>
                table.updateFilters(currentParamMap, { to: e.target.value })
              }
              className={inputCls}
            />
          </div>

          <div className="flex gap-2 lg:col-span-5 lg:justify-end">
            <Button type="submit" variant="primary" size="sm">
              Apply Search
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={clearAllFilters}
            >
              Reset
            </Button>
          </div>
        </form>
      </Card>

      {table.selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/40 bg-accent-soft px-4 py-3 dark:border-[#E08A6B]/40 dark:bg-[#1E2C47]">
          <span className="text-sm font-semibold text-navy">
            {table.selectedIds.length} selected
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Bulk status action"
              value={table.bulkStatus}
              onChange={(e) => table.setBulkStatus(e.target.value)}
              className="min-h-9 rounded-xl border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium capitalize text-navy dark:border-[#22304A] dark:bg-[#0F172A] dark:text-[#F1EEE9]"
            >
              <option value="">Set status...</option>
              {BRAND_STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={!table.bulkStatus || table.bulkSaving}
              onClick={() => void table.applyBulkStatus("brand enquiries")}
            >
              {table.bulkSaving ? "Updating..." : "Apply"}
            </Button>
            <a
              href={table.buildExportHref(currentParamMap, true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-navy hover:bg-surface-muted dark:border-[#22304A] dark:bg-[#0F172A] dark:text-[#F1EEE9]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Selection</span>
            </a>
            <button
              type="button"
              onClick={() => table.setSelectedIds([])}
              aria-label="Clear selection"
              className="rounded-lg p-1.5 text-slate-muted hover:text-navy cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Desktop Table */}
      <Card
        padding="none"
        className="hidden overflow-hidden md:block dark:border-[#22304A] dark:bg-[#131C2E]"
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-warm bg-surface-warm/70 text-xs font-semibold uppercase tracking-wider text-slate-muted dark:border-[#22304A] dark:bg-[#0F172A]">
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Select all brand enquiries on page"
                    checked={allSelectedOnPage}
                    onChange={table.toggleAllOnPage}
                    className="h-4 w-4 rounded accent-accent"
                  />
                </th>
                <th className="px-3 py-3">
                  <button
                    type="button"
                    onClick={() => toggleSort("created_at")}
                    className="inline-flex items-center gap-1 hover:text-navy cursor-pointer"
                  >
                    <span>Date</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-3">
                  <button
                    type="button"
                    onClick={() => toggleSort("company_name")}
                    className="inline-flex items-center gap-1 hover:text-navy cursor-pointer"
                  >
                    <span>Company</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-3">Contact</th>
                <th className="px-3 py-3">Budget</th>
                <th className="px-3 py-3">Platforms</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-warm dark:divide-[#22304A]">
              {data.items.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-sm text-slate-muted"
                  >
                    No brand enquiries match the current filters.
                  </td>
                </tr>
              ) : (
                data.items.map((brand) => (
                  <tr
                    key={brand.id}
                    onClick={() => table.openItem(brand)}
                    className="cursor-pointer transition-colors hover:bg-surface-warm/50 dark:hover:bg-[#1A2438]"
                  >
                    <td
                      className="px-4 py-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        aria-label={`Select ${brand.company_name}`}
                        checked={table.selectedIds.includes(brand.id)}
                        onChange={() => table.toggleRow(brand.id)}
                        className="h-4 w-4 rounded accent-accent"
                      />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-muted">
                      {formatShortDate(brand.created_at)}
                    </td>
                    <td className="px-3 py-3 font-medium text-navy">
                      {brand.company_name}
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-text">
                      <span className="block font-medium text-navy">
                        {brand.contact_person}
                      </span>
                      <span className="text-slate-muted">{brand.email}</span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-text">
                      {brand.budget_range}
                    </td>
                    <td className="max-w-[200px] truncate px-3 py-3 text-xs text-slate-text">
                      {brand.preferred_platforms.join(", ")}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <StatusBadge status={brand.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 pb-4">
          <AdminPagination
            page={data.page}
            pageSize={data.pageSize}
            total={data.total}
            totalPages={data.totalPages}
            onPageChange={(next) =>
              table.updateFilters(currentParamMap, { page: String(next) })
            }
          />
        </div>
      </Card>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {data.items.length === 0 ? (
          <Card padding="md" className="text-center text-sm text-slate-muted">
            No brand enquiries match the current filters.
          </Card>
        ) : (
          data.items.map((brand) => (
            <Card
              key={brand.id}
              padding="sm"
              className="space-y-2.5 dark:border-[#22304A] dark:bg-[#131C2E]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    aria-label={`Select ${brand.company_name}`}
                    checked={table.selectedIds.includes(brand.id)}
                    onChange={() => table.toggleRow(brand.id)}
                    className="mt-1 h-4 w-4 rounded accent-accent"
                  />
                  <button
                    type="button"
                    onClick={() => table.openItem(brand)}
                    className="text-left cursor-pointer"
                  >
                    <p className="font-heading text-base font-bold text-navy">
                      {brand.company_name}
                    </p>
                    <p className="text-xs text-slate-muted">
                      {brand.contact_person}
                    </p>
                  </button>
                </div>
                <StatusBadge status={brand.status} />
              </div>

              <p className="text-xs text-slate-text">{brand.budget_range}</p>
              <div className="flex items-center justify-between border-t border-border-warm pt-2.5 dark:border-[#22304A]">
                <span className="text-xs text-slate-muted">
                  {formatShortDate(brand.created_at)}
                </span>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => table.openItem(brand)}
                >
                  Details
                </Button>
              </div>
            </Card>
          ))
        )}

        <AdminPagination
          page={data.page}
          pageSize={data.pageSize}
          total={data.total}
          totalPages={data.totalPages}
          onPageChange={(next) =>
            table.updateFilters(currentParamMap, { page: String(next) })
          }
        />
      </div>

      {/* Detail Drawer */}
      <SubmissionDrawer
        open={Boolean(activeBrand)}
        title={activeBrand?.company_name ?? ""}
        subtitle={
          activeBrand
            ? `${activeBrand.contact_person} • Submitted ${formatShortDate(activeBrand.created_at)}`
            : ""
        }
        status={activeBrand?.status ?? "new"}
        statusOptions={BRAND_STATUS_OPTIONS}
        notes={activeBrand?.notes ?? null}
        deleteLabel={activeBrand?.company_name ?? "brand enquiry"}
        onClose={table.closeItem}
        onStatusChange={async (nextStatus) => {
          if (!activeBrand) return;
          await table.patchRecord(
            activeBrand.id,
            { status: nextStatus },
            "Status saved."
          );
        }}
        onSaveNotes={async (nextNotes) => {
          if (!activeBrand) return;
          await table.patchRecord(
            activeBrand.id,
            { notes: nextNotes },
            "Notes saved."
          );
        }}
        onDelete={async () => {
          if (!activeBrand) return;
          await table.deleteRecord(activeBrand.id);
        }}
        actions={
          <>
            {activeWaUrl && (
              <a
                href={activeWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-whatsapp px-3.5 py-2 text-xs font-semibold text-[#0B1220] hover:bg-whatsapp-hover"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
            {activeEmailUrl && (
              <a
                href={activeEmailUrl}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-navy hover:bg-surface-muted dark:border-[#22304A] dark:bg-[#131C2E] dark:text-[#F1EEE9]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            )}
          </>
        }
      >
        {activeBrand && (
          <DetailFieldsGrid
            items={[
              { label: "Company", value: activeBrand.company_name },
              { label: "Contact Person", value: activeBrand.contact_person },
              { label: "Work Email", value: activeBrand.email },
              { label: "Phone / WhatsApp", value: activeBrand.phone },
              { label: "Budget Range", value: activeBrand.budget_range },
              {
                label: "Preferred Platforms",
                value: activeBrand.preferred_platforms.join(", "),
              },
              {
                label: "Campaign Message",
                value: (
                  <p className="whitespace-pre-wrap leading-relaxed">
                    {activeBrand.message}
                  </p>
                ),
                fullWidth: true,
              },
            ]}
          />
        )}
      </SubmissionDrawer>

      <ToastBanner toast={table.toast} onDismiss={() => table.setToast(null)} />
    </div>
  );
}
