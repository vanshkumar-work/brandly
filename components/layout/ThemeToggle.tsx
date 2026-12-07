"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";

const emptySubscribe = () => () => {};

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ showLabel = false, className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && theme === "dark";

  function handleToggle() {
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle color theme"
      }
      title={mounted ? (isDark ? "Light mode" : "Dark mode") : "Toggle theme"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border border-border-warm bg-surface text-navy transition-colors duration-200 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy dark:border-[#22304A] dark:bg-[#131C2E] dark:hover:bg-[#1A2438] dark:hover:border-[#34496E] cursor-pointer",
        showLabel ? "min-h-12 px-4 py-3 text-base font-medium md:min-h-0 md:px-3.5 md:py-2.5 md:text-sm" : "h-11 w-11 md:h-10 md:w-10",
        className
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 text-[#E08A6B]" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-navy" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
      {showLabel && (
        <span>{mounted ? (isDark ? "Light mode" : "Dark mode") : "Theme"}</span>
      )}
    </button>
  );
}
