import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Mail, Sparkles, Users } from "lucide-react";
import { requireAdminPageSession } from "@/lib/admin/auth";
import { getAdminOverviewData } from "@/lib/admin/queries";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { SubmissionsChart } from "@/components/admin/SubmissionsChart";

export const metadata: Metadata = {
  title: "Overview",
  robots: { index: false, follow: false, nocache: true },
};

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

async function OverviewContent() {
  await requireAdminPageSession();
  const data = await getAdminOverviewData();

  const statCards = [
    {
      label: "Total Creators",
      value: data.stats.totalCreators,
      icon: Users,
      href: "/admin/creators",
    },
    {
      label: "New Creators (7d)",
      value: data.stats.newCreatorsLast7Days,
      icon: Sparkles,
      href: "/admin/creators",
    },
    {
      label: "Total Brand Enquiries",
      value: data.stats.totalBrandEnquiries,
      icon: Briefcase,
      href: "/admin/brands",
    },
    {
      label: "New Enquiries",
      value: data.stats.newBrandEnquiries,
      icon: Briefcase,
      href: "/admin/brands?status=new",
    },
    {
      label: "Total Contact Messages",
      value: data.stats.totalContactMessages,
      icon: Mail,
      href: "/admin/contact",
    },
  ];

  const collabTotal =
    data.collabBreakdown.Paid +
    data.collabBreakdown.Barter +
    data.collabBreakdown.Both;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Operations Overview
        </h1>
        <p className="mt-1 text-sm text-slate-text">
          Live snapshot of creator applications, brand campaign enquiries, and
          inbound contact messages.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.label} href={item.href}>
              <Card
                interactive
                padding="sm"
                className="h-full dark:bg-[#131C2E]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-muted">
                    {item.label}
                  </span>
                  <Icon
                    className="h-4 w-4 text-accent dark:text-[#E08A6B]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 font-heading text-3xl font-bold tabular-nums text-navy">
                  {item.value.toLocaleString("en-US")}
                </p>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* 30-day Chart & Breakdowns */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card
          padding="md"
          className="lg:col-span-7 dark:border-[#22304A] dark:bg-[#131C2E]"
        >
          <div className="mb-4">
            <h2 className="font-heading text-lg font-bold text-navy">
              Submissions Over Last 30 Days
            </h2>
            <p className="text-xs text-slate-muted">
              Combined daily volume across creators, brand enquiries, and
              contact messages
            </p>
          </div>
          <SubmissionsChart data={data.dailySubmissions} />
        </Card>

        <div className="space-y-6 lg:col-span-5">
          <Card
            padding="md"
            className="dark:border-[#22304A] dark:bg-[#131C2E]"
          >
            <h2 className="font-heading text-lg font-bold text-navy">
              Creators by Collab Type
            </h2>
            <div className="mt-4 space-y-3">
              {(["Paid", "Barter", "Both"] as const).map((type) => {
                const count = data.collabBreakdown[type];
                const pct =
                  collabTotal > 0 ? Math.round((count / collabTotal) * 100) : 0;
                return (
                  <div key={type} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-navy">{type}</span>
                      <span className="tabular-nums text-slate-muted">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted dark:bg-[#0F172A]">
                      <div
                        className="h-full rounded-full bg-accent dark:bg-[#E08A6B]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card
            padding="md"
            className="dark:border-[#22304A] dark:bg-[#131C2E]"
          >
            <h2 className="font-heading text-lg font-bold text-navy">
              Creators by Status
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {(["new", "contacted", "shortlisted", "rejected"] as const).map(
                (status) => (
                  <Link
                    key={status}
                    href={`/admin/creators?status=${status}`}
                    className="flex items-center justify-between rounded-xl border border-border-warm bg-bg px-3.5 py-2.5 transition-colors hover:border-border-strong dark:border-[#22304A] dark:bg-[#0F172A] dark:hover:border-[#34496E]"
                  >
                    <StatusBadge status={status} />
                    <span className="font-heading text-lg font-bold tabular-nums text-navy">
                      {data.creatorStatusBreakdown[status]}
                    </span>
                  </Link>
                )
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Latest 5 Submissions */}
      <Card
        padding="md"
        className="dark:border-[#22304A] dark:bg-[#131C2E]"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-lg font-bold text-navy">
              Latest 5 Submissions
            </h2>
            <p className="text-xs text-slate-muted">
              Most recent activity across all intake forms
            </p>
          </div>
        </div>

        {data.latestSubmissions.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-muted">
            No submissions recorded yet.
          </p>
        ) : (
          <ul className="divide-y divide-border-warm dark:divide-[#22304A]">
            {data.latestSubmissions.map((item) => (
              <li key={`${item.type}-${item.id}`}>
                <Link
                  href={item.href}
                  className="flex flex-col gap-2 py-3.5 transition-colors hover:bg-surface-warm/60 dark:hover:bg-[#1A2438]/60 sm:flex-row sm:items-center sm:justify-between sm:rounded-xl sm:px-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] font-semibold text-navy dark:bg-[#0F172A]">
                        {item.typeLabel}
                      </span>
                      <span className="truncate text-sm font-semibold text-navy">
                        {item.title}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-muted">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-muted">
                    {formatDateTime(item.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-surface-muted dark:bg-[#131C2E]" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl border border-border-warm bg-surface dark:border-[#22304A] dark:bg-[#131C2E]"
              />
            ))}
          </div>
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}
