import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { WhatsAppCommunityCard } from "@/components/layout/WhatsAppCommunityCard";
import {
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/ui/SocialIcons";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "For Brands", href: "/brands" },
  { label: "Join as Creator", href: "/join" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-panel-dark-border bg-panel-dark pb-28 pt-16 text-white md:pb-12">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo size="md" />
            <p className="max-w-sm text-base leading-relaxed text-white/75 md:text-sm">
              {siteConfig.tagline}
            </p>
            <div className="flex items-center gap-3 md:gap-2.5">
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brandly on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/15 hover:text-white md:h-9 md:w-9"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brandly on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/15 hover:text-white md:h-9 md:w-9"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brandly on YouTube"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/15 hover:text-white md:h-9 md:w-9"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.08em] text-white/60">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2 text-base md:gap-x-4 md:gap-y-2.5 md:text-sm lg:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-white/80 transition-colors hover:text-white md:min-h-0"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Community */}
          <div className="space-y-5 lg:col-span-5">
            <h3 className="text-xs font-medium uppercase tracking-[0.08em] text-white/60">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-base text-white/80 md:space-y-3 md:text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-accent md:mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all hover:text-white hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-accent md:mt-0.5" aria-hidden="true" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  {siteConfig.phone} (WhatsApp & Calls)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent md:mt-0.5" aria-hidden="true" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.line2}
                </span>
              </li>
            </ul>

            <WhatsAppCommunityCard variant="compact" inverted />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row md:items-center md:text-xs">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 md:gap-5">
            <Link
              href="/privacy"
              className="inline-flex min-h-11 items-center hover:text-white md:min-h-0"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-11 items-center hover:text-white md:min-h-0"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
