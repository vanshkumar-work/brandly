import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "secondary"
  | "ghost"
  | "whatsapp";

export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-btn-primary text-btn-primary-text hover:bg-btn-primary-hover border border-btn-primary shadow-sm dark:focus-visible:outline-[#E08A6B]",
  accent:
    "bg-accent text-white hover:bg-accent-hover border border-accent shadow-sm dark:text-[#0B1220] dark:font-semibold dark:focus-visible:outline-[#E08A6B]",
  secondary:
    "bg-surface text-navy hover:bg-surface-warm border border-border-strong shadow-xs dark:bg-transparent dark:border-[#22304A] dark:text-[#F1EEE9] dark:hover:border-[#3B5178] dark:hover:bg-[#1A2438]/60",
  ghost:
    "bg-transparent text-navy hover:bg-surface-muted border border-transparent dark:hover:bg-[#1A2438]",
  whatsapp:
    "bg-whatsapp text-[#0B1220] hover:bg-whatsapp-hover border border-whatsapp/80 shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-12 px-5 py-3 text-base rounded-xl gap-2 md:min-h-0 md:px-3.5 md:py-2 md:text-sm md:gap-1.5",
  md: "min-h-12 px-6 py-3.5 text-base font-medium rounded-xl gap-2 md:min-h-0 md:px-5 md:py-2.5 md:text-sm",
  lg: "min-h-12 px-6 py-3.5 text-base font-medium rounded-xl gap-2.5",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
): string {
  return cn(
    "inline-flex items-center justify-center font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = getButtonClasses(variant, size, className);

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
