"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/creators", label: "Creators", icon: Users },
  { href: "/admin/brands", label: "Brand Enquiries", icon: Briefcase },
  { href: "/admin/contact", label: "Contact Messages", icon: Mail },
] as const;

export function AdminShell({
  adminEmail,
  children,
}: {
  adminEmail: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  function isActive(href: string): boolean {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      setMobileOpen(false);
      router.push("/admin/login");
      router.refresh();
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2 px-2">
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <BrandLogo size="sm" linked={false} priority />
            <div>
              <span className="block font-heading text-sm font-bold text-navy">
                Brandly
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-accent">
                Admin
              </span>
            </div>
          </Link>
        </div>

        <nav aria-label="Admin navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-btn-primary text-btn-primary-text dark:bg-[#1E2C47] dark:text-[#F1EEE9] dark:border dark:border-[#E08A6B]/50"
                    : "text-slate-text hover:bg-surface-muted hover:text-navy dark:hover:bg-[#1A2438]"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-border-warm pt-4 dark:border-[#22304A]">
        <div className="px-2">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-muted">
            Signed in
          </p>
          <p className="truncate text-xs font-medium text-navy">{adminEmail}</p>
        </div>

        <ThemeToggle showLabel className="w-full justify-start" />

        <button
          type="button"
          onClick={() => void handleLogout()}
          disabled={loggingOut}
          className="flex w-full items-center gap-2.5 rounded-xl border border-border-warm bg-bg px-3.5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-error-soft hover:text-error dark:border-[#22304A] dark:bg-[#0F172A] dark:hover:border-[#F08A8A]/40 dark:hover:bg-[#F08A8A]/14 dark:hover:text-[#F08A8A] cursor-pointer disabled:opacity-60"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{loggingOut ? "Logging out..." : "Logout"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-bg lg:flex-row">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border-warm bg-surface/95 px-4 py-3 backdrop-blur-sm dark:border-[#22304A] dark:bg-[#131C2E]/95 lg:hidden">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2.5 rounded-xl"
        >
          <BrandLogo size="sm" linked={false} />
          <span className="font-heading text-sm font-bold text-navy">
            Brandly Admin
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close admin menu" : "Open admin menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-warm bg-surface text-navy dark:border-[#22304A] dark:bg-[#0F172A] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile collapsible drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-border-warm bg-surface shadow-xl dark:border-[#22304A] dark:bg-[#131C2E]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop left sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border-warm bg-surface dark:border-[#22304A] dark:bg-[#131C2E] lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Main admin content */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
}
