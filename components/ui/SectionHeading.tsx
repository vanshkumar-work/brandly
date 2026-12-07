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
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-strong/75 bg-surface px-5 py-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-accent shadow-[0_1px_4px_rgba(15,27,51,0.04)] dark:border-[#22304A] dark:bg-[#131C2E] dark:shadow-none sm:mb-6 sm:px-6 sm:py-2.5 sm:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl font-bold leading-[1.24] tracking-normal text-navy md:text-4xl md:leading-[1.18] md:tracking-tight lg:text-[2.45rem] lg:leading-[1.16]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base font-normal leading-[1.7] text-slate-text md:mt-5 md:text-lg md:leading-[1.65]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
