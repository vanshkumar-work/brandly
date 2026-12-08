"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const HOME_SECTION_IDS = ["services", "for-creators"] as const;

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [activeHash, setActiveHash] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      setScrolled(window.scrollY > 12);

      if (pathname !== "/") {
        setActiveHash("");
        return;
      }

      // If at the very top of Home, always highlight Home
      if (window.scrollY < 160) {
        setActiveHash("");
        return;
      }

      // Check which tracked Home section actually covers the focus line below the sticky header
      const focusLine = 150;
      let matchedHash = "";

      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusLine && rect.bottom > focusLine) {
          matchedHash = `/#${id}`;
          break;
        }
      }

      setActiveHash(matchedHash);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateNavState);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const effectiveHash = pathname === "/" ? activeHash : "";

  function isLinkActive(href: string): boolean {
    if (href === "/") {
      return pathname === "/" && effectiveHash === "";
    }
    if (href.startsWith("/#")) {
      return pathname === "/" && effectiveHash === href;
    }
    return pathname === href;
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-colors duration-200",
        scrolled
          ? "border-border-warm bg-bg/95 backdrop-blur-md shadow-[var(--shadow-soft)] dark:border-[#22304A] dark:bg-[#0B1220]/90"
          : "border-transparent bg-bg/85 backdrop-blur-sm dark:border-[#22304A]/70 dark:bg-[#0B1220]/85"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[74px]">
          {/* Mobile & tablet logo button: toggles the mobile navigation menu */}
          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy lg:hidden cursor-pointer"
          >
            <BrandLogo size="md" linked={false} priority />
          </button>

          {/* Desktop logo link: navigates to Home */}
          <div className="hidden lg:inline-flex">
            <BrandLogo size="md" priority />
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center lg:flex lg:gap-0.5 xl:gap-1">
            {siteConfig.navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={item.prefetch}
                  rel={item.rel}
                  onClick={() => {
                    if (item.href === "/") {
                      setActiveHash("");
                    } else if (item.href.startsWith("/#")) {
                      setActiveHash(item.href);
                    }
                  }}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors xl:px-3",
                    active
                      ? "bg-surface-muted text-navy dark:bg-[#131C2E]"
                      : "text-slate-text hover:bg-surface-muted/60 hover:text-navy dark:hover:bg-[#1A2438]/70"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            <ButtonLink href="/join" variant="primary" size="md">
              <span>Join as Creator</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-warm bg-surface text-navy transition-colors hover:bg-surface-muted dark:border-[#22304A] dark:bg-[#131C2E] dark:hover:bg-[#1A2438] md:h-10 md:w-10 cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border-warm bg-bg px-5 py-6 shadow-md dark:border-[#22304A] dark:bg-[#131C2E] lg:hidden"
        >
          <Container className="px-0">
            <div className="mb-5 flex items-center justify-between border-b border-border-warm pb-4 dark:border-[#22304A]">
              <BrandLogo size="sm" onLinkClick={() => setOpenForPath(null)} />
              <ThemeToggle showLabel />
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
              {siteConfig.navLinks.map((item) => {
                const active = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={item.prefetch}
                    rel={item.rel}
                    onClick={() => {
                      setOpenForPath(null);
                      if (item.href === "/") {
                        setActiveHash("");
                      } else if (item.href.startsWith("/#")) {
                        setActiveHash(item.href);
                      }
                    }}
                    className={cn(
                      "flex min-h-12 items-center rounded-xl px-4 py-3 text-lg font-medium transition-colors",
                      active
                        ? "bg-surface-muted text-navy dark:bg-[#1A2438]"
                        : "text-slate-text hover:bg-surface-muted/70 hover:text-navy dark:hover:bg-[#1A2438]/70"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-4">
                <ButtonLink
                  href="/join"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setOpenForPath(null)}
                >
                  <span>Join as Creator</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
