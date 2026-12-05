import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-strong/75 bg-surface px-5 py-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-accent shadow-[0_1px_4px_rgba(15,27,51,0.04)] sm:mb-6 sm:px-6 sm:py-2.5 sm:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl font-bold leading-[1.18] tracking-tight text-navy sm:text-4xl lg:text-[2.45rem] lg:leading-[1.16]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base font-normal leading-[1.65] text-slate-text sm:mt-5 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
