import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { LOGO_PATH, siteConfig } from "@/config/site";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SiteChrome } from "@/components/layout/SiteChrome";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Paid & Barter Influencer Marketing Agency`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "influencer marketing agency",
    "paid creator collaborations",
    "barter collaborations",
    "product seeding",
    "UGC creators",
    "Brandly",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Paid & Barter Influencer Marketing Agency`,
    description: siteConfig.description,
    images: [
      {
        url: LOGO_PATH,
        width: 740,
        height: 604,
        alt: `${siteConfig.name} — Influence. Connect. Grow.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Paid & Barter Influencer Marketing Agency`,
    description: siteConfig.description,
    images: [LOGO_PATH],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans font-normal text-ink">
        <ThemeProvider>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
