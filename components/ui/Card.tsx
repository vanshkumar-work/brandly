import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg" | "none";
  interactive?: boolean;
}

const paddingClasses = {
  none: "",
  sm: "p-5",
  md: "p-6 md:p-7",
  lg: "p-6 md:p-9",
};

export function Card({
  children,
  className,
  padding = "md",
  interactive = false,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border-warm bg-surface shadow-[var(--shadow-soft)] dark:border-[#22304A]",
        interactive &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card)] dark:hover:bg-[#1A2438] dark:hover:border-[#34496E]",
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
