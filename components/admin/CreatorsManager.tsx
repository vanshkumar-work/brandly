"use client";

import { useState } from "react";
import {
  ArrowUpDown,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import {
  COLLABORATION_TYPE_OPTIONS,
  FOLLOWER_RANGE_OPTIONS,
  NICHE_OPTIONS,
} from "@/lib/validations/creator";
import {
  buildAdminWhatsAppUrl,
  buildInstagramUrl,
  buildMailtoUrl,
  buildSafeExternalUrl,
} from "@/lib/admin/links";
import {
  CREATOR_STATUS_OPTIONS,
  type CreatorsQueryInput,
} from "@/lib/admin/schemas";
import type { CreatorRecord, PaginatedResult } from "@/lib/admin/queries";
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

export function CreatorsManager({
  data,
  filters,
  selectedIdFromUrl,
}: {
  data: PaginatedResult<CreatorRecord>;
  filters: CreatorsQueryInput;
  selectedIdFromUrl?: string;
}) {
  const [searchDraft, setSearchDraft] = useState(filters.q);
  const [cityDraft, setCityDraft] = useState(filters.city);

  const table = useAdminResourceTable({
    basePath: "/admin/creators",
    apiPath: "/api/admin/creators",
    items: data.items,
    selectedIdFromUrl,
  });

  const currentParamMap: Record<string, string> = {
    page: String(filters.page),
    pageSize: String(filters.pageSize),
    q: filters.q,
    status: filters.status,
    collabType: filters.collabType,
    niche: filters.niche,
    followerRange: filters.followerRange,
    city: filters.city,
    from: filters.from,
    to: filters.to,
    sortBy: filters.sortBy,
    sortDir: filters.sortDir,
  };

  function toggleSort(column: CreatorsQueryInput["sortBy"]) {
    const nextDir =
      filters.sortBy === column && filters.sortDir === "desc" ? "asc" : "desc";
    table.updateFilters(currentParamMap, { sortBy: column, sortDir: nextDir });
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    table.updateFilters(currentParamMap, {
      q: searchDraft.trim(),
      city: cityDraft.trim(),
    });
  }

  function clearAllFilters() {
    setSearchDraft("");
    setCityDraft("");
    table.updateFilters({}, {});
  }

  const allSelectedOnPage =
    data.items.length > 0 &&
    data.items.every((item) => table.selectedIds.includes(item.id));

  const activeCreator = table.activeItem;
  const activeWaUrl = activeCreator
    ? buildAdminWhatsAppUrl(
        activeCreator.phone,
        `Hi ${activeCreator.full_name}, thanks for applying to Brandly! We reviewed your profile and would love to discuss upcoming campaigns.`
      )
    : null;
  const activeEmailUrl = activeCreator
    ? buildMailtoUrl(activeCreator.email, "Brandly Creator Collaboration")
    : null;
  const activeIgUrl = activeCreator
    ? buildInstagramUrl(activeCreator.instagram_handle)
    : null;
  const activeYtUrl = activeCreator
    ? buildSafeExternalUrl(activeCreator.youtube_link)
    : null;

  return (
    <div className="space-y-5">
      {/* Header + Export */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Creators
          </h1>
          <p className="mt-0.5 text-sm text-slate-text">
            {data.total} {data.total === 1 ? "creator profile" : "creator profiles"}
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

      {/* Filters Card */}
      <Card
        padding="sm"
        className="space-y-3 dark:border-[#22304A] dark:bg-[#131C2E]"
      >
        <form
          onSubmit={handleSearchSubmit}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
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
              placeholder="Search name, email, phone, or @handle..."
              aria-label="Search creators"
              className={`${inputCls} pl-9`}
            />
          </div>

          <input
            type="text"
            value={cityDraft}
            onChange={(e) => setCityDraft(e.target.value)}
            placeholder="Filter by city..."
            aria-label="Filter by city"
            className={inputCls}
          />

          <div className="flex gap-2">
            <Button type="submit" variant="primary" size="sm" className="flex-1">
              Apply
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

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          <select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(e) =>
              table.updateFilters(currentParamMap, { status: e.target.value })
            }
            className={inputCls}
          >
            <option value="">All statuses</option>
            {CREATOR_STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                Status: {opt}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by collaboration type"
            value={filters.collabType}
            onChange={(e) =>
              table.updateFilters(currentParamMap, {
                collabType: e.target.value,
              })
            }
            className={inputCls}
          >
            <option value="">All collab types</option>
            {COLLABORATION_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by niche"
            value={filters.niche}
            onChange={(e) =>
              table.updateFilters(currentParamMap, { niche: e.target.value })
            }
            className={inputCls}
          >
            <option value="">All niches</option>
            {NICHE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by follower range"
            value={filters.followerRange}
            onChange={(e) =>
              table.updateFilters(currentParamMap, {
                followerRange: e.target.value,
              })
            }
            className={inputCls}
          >
            <option value="">All follower tiers</option>
            {FOLLOWER_RANGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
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
      </Card>

      {/* Bulk actions bar */}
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
              {CREATOR_STATUS_OPTIONS.map((opt) => (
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
              onClick={() => void table.applyBulkStatus("creators")}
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
                    aria-label="Select all creators on page"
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
                    onClick={() => toggleSort("full_name")}
                    className="inline-flex items-center gap-1 hover:text-navy cursor-pointer"
                  >
                    <span>Name</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-3">Instagram</th>
                <th className="px-3 py-3">
                  <button
                    type="button"
                    onClick={() => toggleSort("follower_range")}
                    className="inline-flex items-center gap-1 hover:text-navy cursor-pointer"
                  >
                    <span>Followers</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-3">Niches</th>
                <th className="px-3 py-3">Collab</th>
                <th className="px-3 py-3">City</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-warm dark:divide-[#22304A]">
              {data.items.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-10 text-center text-sm text-slate-muted"
                  >
                    No creator profiles match the current filters.
                  </td>
                </tr>
              ) : (
                data.items.map((creator) => {
                  const igUrl = buildInstagramUrl(creator.instagram_handle);
                  const checked = table.selectedIds.includes(creator.id);
                  return (
                    <tr
                      key={creator.id}
                      onClick={() => table.openItem(creator)}
                      className="cursor-pointer transition-colors hover:bg-surface-warm/50 dark:hover:bg-[#1A2438]"
                    >
                      <td
                        className="px-4 py-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          aria-label={`Select ${creator.full_name}`}
                          checked={checked}
                          onChange={() => table.toggleRow(creator.id)}
                          className="h-4 w-4 rounded accent-accent"
                        />
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-muted">
                        {formatShortDate(creator.created_at)}
                      </td>
                      <td className="px-3 py-3 font-medium text-navy">
                        {creator.full_name}
                      </td>
                      <td
                        className="px-3 py-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {igUrl ? (
                          <a
                            href={igUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                          >
                            <span>{creator.instagram_handle}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-xs text-slate-text">
                            {creator.instagram_handle}
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-text">
                        {creator.follower_range}
                      </td>
                      <td className="max-w-[180px] truncate px-3 py-3 text-xs text-slate-text">
                        {creator.niches.join(", ")}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-text">
                        {creator.collab_type}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-text">
                        {creator.city}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <StatusBadge status={creator.status} />
                      </td>
                    </tr>
                  );
                })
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

      {/* Mobile Stacked Cards */}
      <div className="space-y-3 md:hidden">
        {data.items.length === 0 ? (
          <Card padding="md" className="text-center text-sm text-slate-muted">
            No creator profiles match the current filters.
          </Card>
        ) : (
          data.items.map((creator) => {
            const checked = table.selectedIds.includes(creator.id);
            return (
              <Card
                key={creator.id}
                padding="sm"
                className="space-y-2.5 dark:border-[#22304A] dark:bg-[#131C2E]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      aria-label={`Select ${creator.full_name}`}
                      checked={checked}
                      onChange={() => table.toggleRow(creator.id)}
                      className="mt-1 h-4 w-4 rounded accent-accent"
                    />
                    <button
                      type="button"
                      onClick={() => table.openItem(creator)}
                      className="text-left cursor-pointer"
                    >
                      <p className="font-heading text-base font-bold text-navy">
                        {creator.full_name}
                      </p>
                      <p className="text-xs text-accent">
                        {creator.instagram_handle}
                      </p>
                    </button>
                  </div>
                  <StatusBadge status={creator.status} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-text">
                  <div>
                    <span className="text-slate-muted">Followers: </span>
                    {creator.follower_range}
                  </div>
                  <div>
                    <span className="text-slate-muted">Collab: </span>
                    {creator.collab_type}
                  </div>
                  <div>
                    <span className="text-slate-muted">City: </span>
                    {creator.city}
                  </div>
                  <div>
                    <span className="text-slate-muted">Date: </span>
                    {formatShortDate(creator.created_at)}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-border-warm pt-2.5 dark:border-[#22304A]">
                  <span className="truncate text-xs text-slate-muted">
                    {creator.niches.join(", ")}
                  </span>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => table.openItem(creator)}
                  >
                    Details
                  </Button>
                </div>
              </Card>
            );
          })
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
        open={Boolean(activeCreator)}
        title={activeCreator?.full_name ?? ""}
        subtitle={
          activeCreator
            ? `${activeCreator.city} • Submitted ${formatShortDate(activeCreator.created_at)}`
            : ""
        }
        status={activeCreator?.status ?? "new"}
        statusOptions={CREATOR_STATUS_OPTIONS}
        notes={activeCreator?.notes ?? null}
        deleteLabel={activeCreator?.full_name ?? "creator"}
        onClose={table.closeItem}
        onStatusChange={async (nextStatus) => {
          if (!activeCreator) return;
          await table.patchRecord(
            activeCreator.id,
            { status: nextStatus },
            "Status saved."
          );
        }}
        onSaveNotes={async (nextNotes) => {
          if (!activeCreator) return;
          await table.patchRecord(
            activeCreator.id,
            { notes: nextNotes },
            "Notes saved."
          );
        }}
        onDelete={async () => {
          if (!activeCreator) return;
          await table.deleteRecord(activeCreator.id);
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
            {activeIgUrl && (
              <a
                href={activeIgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-navy hover:bg-surface-muted dark:border-[#22304A] dark:bg-[#131C2E] dark:text-[#F1EEE9]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open Instagram</span>
              </a>
            )}
          </>
        }
      >
        {activeCreator && (
          <DetailFieldsGrid
            items={[
              { label: "Email", value: activeCreator.email },
              { label: "Phone / WhatsApp", value: activeCreator.phone },
              { label: "City", value: activeCreator.city },
              {
                label: "Age & Gender",
                value: `${activeCreator.age_range}${activeCreator.gender ? ` • ${activeCreator.gender}` : ""}`,
              },
              { label: "Instagram", value: activeCreator.instagram_handle },
              { label: "Follower Tier", value: activeCreator.follower_range },
              {
                label: "Avg. Engagement",
                value: activeCreator.avg_engagement || "Not provided",
              },
              {
                label: "Collab Preference",
                value: activeCreator.collab_type,
              },
              {
                label: "Expected Rate",
                value: activeCreator.expected_rate || "Not specified",
              },
              {
                label: "Languages",
                value: activeCreator.languages.join(", "),
              },
              {
                label: "Niches",
                value: activeCreator.niches.join(", "),
                fullWidth: true,
              },
              {
                label: "YouTube Link",
                value: activeYtUrl ? (
                  <a
                    href={activeYtUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline"
                  >
                    {activeYtUrl}
                  </a>
                ) : (
                  "Not provided"
                ),
                fullWidth: true,
              },
              {
                label: "Other Platform Links",
                value: activeCreator.other_links || "None",
                fullWidth: true,
              },
              {
                label: "Previous Collaborations",
                value: activeCreator.previous_collabs || "None listed",
                fullWidth: true,
              },
              {
                label: "Consent Recorded",
                value: activeCreator.consent
                  ? `Agreed (${formatShortDate(activeCreator.consent_at)})`
                  : "No",
              },
            ]}
          />
        )}
      </SubmissionDrawer>

      <ToastBanner toast={table.toast} onDismiss={() => table.setToast(null)} />
    </div>
  );
}
