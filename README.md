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

### 3. Site Copy, Stats & Values
All content lives cleanly in **`/data`**:

- `data/home.ts` — Hero copy, placeholder brand logos, services, How It Works (For Brands / For Creators), Why Choose Brandly, 9 creator niches, and FAQs.
- `data/stats.ts` — Animated counter numbers (`Creators onboarded`, `Campaigns delivered`, `Brands served`, `Total reach`).
- `data/about.ts` — Agency story, mission, vision, and values.
- `data/legal.ts` — Placeholder Privacy Policy and Terms of Service copy.

### 4. Home Hero & About Page Photography
- **Image Locations:**
  - Home Hero image: `/public/images/hero.jpg` (`HERO_IMAGE` in **`config/site.ts`**)
  - Home About section image: `/public/images/about.jpg` (`ABOUT_IMAGE` in **`config/site.ts`**)
  - About page image: `/public/images/about-page.jpg` (`ABOUT_PAGE_IMAGE` in **`config/site.ts`**)
- **Single-place Configuration:** Update paths, alt texts, dimensions, and `blurDataURL` values for `HERO_IMAGE`, `ABOUT_IMAGE`, and `ABOUT_PAGE_IMAGE` inside **`config/site.ts`**.

### 5. Backend setup (Supabase)
Form submissions (`POST /api/creators`, `POST /api/brands`, `POST /api/contact`) persist directly to PostgreSQL via Supabase on the server (`lib/supabaseServer.ts`, guarded by `import "server-only"`):

1. **Create a Supabase project** and run the entire SQL script in **`supabase/schema.sql`** inside the Supabase **SQL Editor**. This creates the `creators`, `brand_enquiries`, and `contact_messages` tables, validation constraints, unique indexes on `creators.email` and normalized phone numbers, and enables Row Level Security (RLS) with zero public policies.
2. **Configure environment variables** (copy `.env.example` to `.env.local` locally, and configure them in **Vercel Project Settings -> Environment Variables**):
   - `SUPABASE_URL` — Project URL (`https://<ref>.supabase.co`)
   - `SUPABASE_SERVICE_ROLE_KEY` — Server-only Service Role secret (never prefix with `NEXT_PUBLIC_`)
   - Optional distributed rate limiting: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (falls back to an in-memory per-instance limiter with a console warning when omitted)
   - Optional admin alert emails via Resend: `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` (skipped silently when omitted)
3. **Verify API routes:** Run `BASE_URL=http://localhost:3000 bash scripts/test-api.sh` while the server is running to test persistence, duplicate detection (`409`), Origin rejection (`403`), honeypot silent success, and rate limiting (`429`).

### 6. Admin dashboard
A password-protected operations dashboard is available at `/admin` (hidden from search engines via `robots.txt` and `noindex` headers/meta, and excluded from `sitemap.xml` and public navigation):

1. **Generate a bcrypt password hash** locally using a strong unique password (16+ characters recommended):
   ```bash
   node scripts/hash-password.mjs "YourStrongUniquePassword123!"
   ```
2. **Set server-only environment variables** in `.env.local` and Vercel Project Settings (never prefix with `NEXT_PUBLIC_`):
   - `ADMIN_EMAIL` — Owner sign-in email
   - `ADMIN_PASSWORD_HASH` — Output from `scripts/hash-password.mjs`
   - `ADMIN_SESSION_SECRET` — Long random secret (`openssl rand -hex 32`) used to sign HS256 JWT session cookies
3. **Sign in:** Visit `/admin/login` with your configured email and password. Sessions last **8 hours** (`brandly_admin_session` `httpOnly`, `Secure`, `SameSite=Strict` cookie) and are guarded by `proxy.ts` plus server-side session checks on every `/admin` page and `/api/admin/*` endpoint.
4. **Rotate the session secret:** Replace `ADMIN_SESSION_SECRET` with a fresh random string in `.env.local` / Vercel and redeploy; all previously issued admin cookies are immediately invalidated.
