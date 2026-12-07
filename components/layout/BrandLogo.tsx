import Image from "next/image";
import Link from "next/link";
import { LOGO_PATH, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  linked?: boolean;
  priority?: boolean;
  onLinkClick?: () => void;
  className?: string;
}

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-9",
  md: "h-10 sm:h-12", // 40px mobile, 48px desktop
  lg: "h-14",
};

export function BrandLogo({
  size = "md",
  linked = true,
  priority = false,
  onLinkClick,
  className,
}: BrandLogoProps) {
  const imageElement = (
    <span
      className={cn(
        "inline-flex items-center overflow-hidden rounded-xl border border-border-warm bg-black p-1 shadow-[var(--shadow-soft)] dark:border-[#2A3A57] dark:shadow-[0_2px_10px_rgba(0,0,0,0.45)]",
        sizeClasses[size],
        className
      )}
    >
      <Image
        src={LOGO_PATH}
        alt="Brandly logo"
        width={740}
        height={604}
        priority={priority}
        sizes="(max-width: 768px) 64px, 80px"
        className="h-full w-auto object-contain"
      />
    </span>
  );

  if (!linked) {
    return imageElement;
  }

  return (
    <Link
      href="/"
      onClick={onLinkClick}
      aria-label={`${siteConfig.name} Home`}
      className="inline-flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
    >
      {imageElement}
    </Link>
  );
}
