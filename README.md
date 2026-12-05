# Brandly — Influencer Marketing Agency UI

A clean, responsive Next.js (App Router + TypeScript + Tailwind CSS) front-end UI for **Brandly**, an influencer marketing agency connecting brands with vetted creators for both **paid** and **barter (product-for-promotion)** collaborations.

## Getting Started

Install dependencies (if not already installed) and start the local development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Serve the built production app
- `npm run lint` — Run ESLint checks

---

## Where to Customize

### 1. Logo, Favicon, WhatsApp & Contact Details
Edit **`config/site.ts`** (single source of truth):

- `LOGO_PATH` — Path to the brand logo used across the navbar, mobile menu, footer, loading skeletons, 404 page, and Open Graph/Twitter metadata (currently `"/logo.png"` pointing to `/public/logo.png`).
- `WHATSAPP_NUMBER` — Country code + phone number with **no `+` sign** (e.g. `"919312518972"`). Used by the floating WhatsApp button, mobile sticky bar, and all WhatsApp CTAs.
- `WHATSAPP_COMMUNITY_LINK` — Your WhatsApp Community invite URL. Used in the Hero link, Final CTA banner, `/join` success screen, Contact page, and Footer.
- `WHATSAPP_DEFAULT_MESSAGE` — Pre-filled chat message when clicking WhatsApp buttons.
- `siteConfig` — Company name, tagline, live domain `url` (used by SEO metadata & `sitemap.xml`), email addresses, phone display, office address, copyright year, and social links.
- **Favicon:** Generated from your logo at `app/icon.png`.

### 2. Light & Dark Mode Colours and Typography
Edit **`app/globals.css`** and **`components/providers/ThemeProvider.tsx`**:

- **Theme Toggle:** Built with `next-themes` (`attribute="class"`, `defaultTheme="light"`, `enableSystem={false}`, saved in `localStorage` under `brandly-theme`). The site always opens in light mode on first visit and switches between light and dark via the toggle button (`Sun` / `Moon` from `lucide-react`) in the desktop navbar and mobile menu (`components/layout/ThemeToggle.tsx`).
- **Light Mode (`:root`) & Dark Mode (`.dark`) CSS Variables** in **`app/globals.css`**:
  - Light mode: `#FAF8F5` warm off-white background, `#FFFFFF` cards, `#0F1B33` deep navy headings/buttons, `#C8694A` terracotta accent (`--brand-gold: #B8935A` also defined).
  - Dark mode: `#0B1220` deep navy-charcoal background, `#131C2E` surface cards, `#22304A` borders, `#F1EEE9` soft off-white primary text, `#9AA7BD` slate secondary text, and `#DA7B5D` muted terracotta accent.
- **Typography:** Uses `Manrope` (weights 400, 500, 600, 700, 800) loaded via `next/font/google` in **`app/layout.tsx`** (`--font-manrope`), mapped to both `--font-sans` and `--font-heading` in **`app/globals.css`** for all headings, body copy, navigation, and UI elements.

### 3. Site Copy, Stats & Team
All content lives cleanly in **`/data`**:

- `data/home.ts` — Hero copy, placeholder brand logos, services, How It Works (For Brands / For Creators), Why Choose Brandly, 9 creator niches, and FAQs.
- `data/stats.ts` — Animated counter numbers (`Creators onboarded`, `Campaigns delivered`, `Brands served`, `Total reach`).
- `data/about.ts` — Agency story, mission, vision, values, and placeholder team profiles.
- `data/legal.ts` — Placeholder Privacy Policy and Terms of Service copy.

### 4. Home Hero, About & Remaining Placeholder Photography
- **Home Hero & About Brandly Images:** Stored at `/public/images/hero.jpg` and `/public/images/about.jpg`.
- **Single-place Configuration:** Update paths, alt texts, dimensions, and `blurDataURL` values for `HERO_IMAGE` and `ABOUT_IMAGE` inside **`config/site.ts`**.
- **Remaining Placeholder Visuals:** Look for `<PlaceholderMedia ... />` usages on **`app/about/page.tsx`** (studio photo & team portraits) and swap them with `next/image` once your remaining photography is ready.

### 5. Connecting a Database Later
Form submissions are cleanly separated from the UI:

- `lib/submitCreator.ts` -> `POST /api/creators` (`app/api/creators/route.ts`)
- `lib/submitBrand.ts` -> `POST /api/brands` (`app/api/brands/route.ts`)
- `lib/submitContact.ts` -> `POST /api/contact` (`app/api/contact/route.ts`)

Each API route already validates payloads with shared Zod schemas (`lib/validations/*`) and contains a clearly marked `// TODO:` block where you can plug in Supabase, Firebase, Google Sheets, or email notifications.
