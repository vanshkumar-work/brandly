# Security Audit & Hardening Report — Brandly

**Target:** Brandly Next.js App Router frontend & Supabase backend (Vercel deployment)  
**Audit Date:** December 8, 2026  

---

## 1. Summary of Findings (Before vs. After)

| Severity | Area | Finding (Before) | Fix Applied (After) | Status |
|---|---|---|---|---|
| **High** | HTTP Headers & CSP | No `headers()` in `next.config.ts`; missing `CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`; `X-Powered-By` header exposed. | Added strict global & `/api/*` security headers in `next.config.ts`, set `poweredByHeader: false`, added `Cache-Control: no-store` and `X-Robots-Tag: noindex, nofollow` on `/api/:path*`. `connect-src` stays `'self'` (no Supabase URL leaked to browser). | Fixed |
| **High** | Database Access & RLS | Stubbed API routes with no Postgres schema or Row Level Security policies. | Added `supabase/schema.sql` with RLS enabled on `creators`, `brand_enquiries`, and `contact_messages` and **zero public policies** (`anon` / `authenticated` privileges revoked). Wired server-only `lib/supabaseServer.ts` (`import "server-only"`) using `SUPABASE_SERVICE_ROLE_KEY`. | Fixed |
| **High** | API Abuse & Origin Controls | `/api/creators`, `/api/brands`, and `/api/contact` lacked rate limiting, body size limits, CSRF/Origin checks, strict method (`405`) & `Content-Type` (`415`) guards, and bot/spam checks. | Implemented check order (`405` method -> `415` JSON -> `403` Origin -> `413` 16 KB body limit -> `429` rate limit via `@upstash/ratelimit` / `@upstash/redis` -> silent `200` honeypot & `1.5s` min submit time -> strict Zod), plus friendly `409` duplicate email/phone handling on `/api/creators`. | Fixed |
| **High** | Input Validation & Formula Injection | Zod schemas allowed unknown fields, lacked enum allowlists on selects/chips, omitted string max lengths on several fields, allowed non-HTTP URLs, and lacked formula-injection escaping. | Converted schemas to `z.strictObject` (`lib/validations/*`), enforced enum allowlists (`lib/validations/helpers.ts`), added max lengths, enforced `http:`/`https:` URL schemes and server-side `consent === true`, and escaped leading `=`, `+`, `-`, `@` with `'` before database writes (`lib/sanitize.ts`) for safe Excel/CSV exports. | Fixed |
| **High** | PII in Server Logs & Errors | Initial stubs logged names and Instagram handles; unhandled errors needed isolation. | Stripped all PII (emails, phones, handles, names) from server logs; API routes log only non-personal Postgres error codes on failure and return generic HTTP error messages (`app/api/*/route.ts`). | Fixed |
| **Medium** | Error Handling & Source Maps | No `app/error.tsx` or `app/global-error.tsx` boundaries; `productionBrowserSourceMaps` and `images.remotePatterns` not locked explicitly. | Added generic `app/error.tsx` and `app/global-error.tsx` (zero stack/error details exposed), set `productionBrowserSourceMaps: false` and `images: { remotePatterns: [] }`. | Fixed |
| **Medium** | External Links & Config URLs | `CreatorRegistrationForm.tsx` had two `target="_blank"` legal links missing `rel="noopener noreferrer"`; config external links lacked runtime HTTPS checks. | Added `rel="noopener noreferrer"` on `CreatorRegistrationForm.tsx` links and `assertHttpsUrl()` validation in `config/site.ts`. | Fixed |
| **Medium** | Env Hygiene & Dependencies | Missing `.env.example` (`!.env.example` missing in `.gitignore`); outdated patch packages. | Added `.env.example` (placeholders only, no `NEXT_PUBLIC_` secrets) with `!.env.example` in `.gitignore`; updated patch/minor dependencies (`next@16.5.1`, `eslint-config-next@16.5.1`, `tailwindcss@4.3.5`, `react-hook-form@7.93.0`); `npm audit` reports 0 vulnerabilities. | Fixed |
| **Low** | Form UX & Privacy Transparency | Missing HTML `autoComplete` hints on forms; stale `"app/about/layout.js"` entry in `tsconfig.json`; Privacy Policy omitted theme localStorage & anti-spam note. | Added semantic `autoComplete` attributes to form inputs, removed dead entry in `tsconfig.json`, and updated `data/legal.ts`. | Fixed |

---

## 2. Database & Credential Security Architecture

### Row Level Security (RLS) & Service Role Key
- **Strict RLS Default-Deny:** `supabase/schema.sql` enables RLS (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) on `creators`, `brand_enquiries`, and `contact_messages`, explicitly revokes privileges from `anon` and `authenticated`, and defines **zero public policies**. Neither the Supabase `anon` key nor direct client REST calls can read or write any table.
- **Server-Only Privileged Access:** `lib/supabaseServer.ts` starts with `import "server-only";` (enforced at build time by Next.js) and reads `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` exclusively inside server API Route Handlers (`app/api/*/route.ts`). Neither variable carries `NEXT_PUBLIC_`, and `connect-src` in CSP stays `'self'`.
- **Key Rotation Rule:** Treat `SUPABASE_SERVICE_ROLE_KEY` as a full-admin bypass credential. **If `SUPABASE_SERVICE_ROLE_KEY` is ever accidentally committed to git, pasted into client code, logged, or exposed**, immediately rotate/regenerate the Service Role key in **Supabase Dashboard -> Project Settings -> API**, update `.env.local` and Vercel environment variables, and redeploy.

### Rate Limiter Scope (`@upstash/ratelimit` + `@upstash/redis`)
- `lib/rateLimit.ts` uses `@upstash/ratelimit` (`slidingWindow(5, "10 m")`) backed by `@upstash/redis` whenever `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set.
- If either Upstash variable is omitted, `lib/rateLimit.ts` logs a console warning and falls back to an in-memory per-instance rate limiter (resets on cold starts and does not share counters across concurrent serverless instances).

### CSP Trade-Off (`cacheComponents: true` vs. Per-Request Nonces)
- `next.config.ts` keeps `cacheComponents: true` and omits `'unsafe-eval'` in production (`'unsafe-eval'` only in `NODE_ENV === "development"`). `script-src` and `style-src` retain `'self' 'unsafe-inline'` for statically cached/PPR React Server Component flight chunks, `next-themes`, and Framer Motion attributes. Removing `'unsafe-inline'` requires migrating from static `cacheComponents` shells to per-request dynamic SSR nonces via `proxy.ts`.

### Optional Notification Emails (`Resend`)
- `lib/notifyEmail.ts` (`import "server-only"`) sends an admin summary (`type`, `name`, `time`, `referenceId`, Supabase dashboard URL) via Resend when `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, and `NOTIFY_EMAIL_FROM` are set, escapes all fields against HTML injection, silently skips when unconfigured, and catches any mail error so form submissions still succeed.

### Admin Authentication Model, Cookies & Abuse Protection
- **Single-Owner Authentication (`lib/admin/auth.ts`, `lib/admin/session.ts`):** No public signup exists. Credentials are validated server-side against `ADMIN_EMAIL` (constant-time SHA-256 `timingSafeEqual`) and `ADMIN_PASSWORD_HASH` (`bcryptjs.compare`, running a dummy hash compare + randomized `250–400 ms` delay on failures so invalid emails and wrong passwords are indistinguishable). Responses always return the generic `"Invalid email or password"` error.
- **Strong Unique Password Policy:** Always generate `ADMIN_PASSWORD_HASH` via `node scripts/hash-password.mjs` using a unique password of at least 16 characters never reused on other services.
- **Signed Cookie Session Settings:** Upon login (`POST /api/admin/login`), an HS256 JWT (`jose`, `iss`/`aud` = `brandly:admin`, `exp` = 8 hours, bound to `ADMIN_EMAIL`) is stored in `brandly_admin_session` with `HttpOnly`, `Secure` (production/HTTPS), `SameSite=Strict`, and `Path=/`. Logout clears the cookie (`Max-Age=0`). Rotating `ADMIN_SESSION_SECRET` or `ADMIN_EMAIL` immediately invalidates active sessions.
- **Defense-in-Depth Enforcement (`proxy.ts` + Server Checks + Origin):** `proxy.ts` intercepts `/admin/*` and `/api/admin/*` before rendering (redirecting unauthenticated page requests to `/admin/login` and returning `401` JSON on API routes), and every Server Component and `/api/admin/*` route re-checks the signed session cookie (`requireAdminPageSession` / `requireAdminApiSession`). All `/api/admin/*` mutations (`POST`, `PATCH`, `DELETE`) also verify the `Origin` / `Sec-Fetch-Site` headers (`403`) and strict Zod schemas.
- **Login Rate Limiting:** `POST /api/admin/login` enforces **5 attempts per 15 minutes per IP** using `@upstash/ratelimit` + `@upstash/redis` (falling back to the in-memory limiter if Upstash env vars are absent).
- **Indexing, Caching & CSV Safety:** `/admin/*` and `/api/admin/*` send `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow`, `<meta name="robots" content="noindex, nofollow">`, and are disallowed in `robots.txt` and absent from `sitemap.xml`. Leading `'=`/`'+`/`'-`/`'@` prefixes added at form intake are stripped cleanly for UI display and re-applied before RFC-4180 CSV export (`text/csv; charset=utf-8` with UTF-8 BOM).

---

## 3. Manual Actions Required Before Production Launch

### Database & Integrations Setup
- [ ] **Run Schema in Supabase:** Open your Supabase project's SQL Editor, paste the contents of `supabase/schema.sql`, and execute it. Confirm RLS shows **Enabled** with zero policies on `creators`, `brand_enquiries`, and `contact_messages`.
- [ ] **Provision Upstash Redis (Recommended):** Create an Upstash Redis database and add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in Vercel so rate limiting applies globally across serverless instances.
- [ ] **Configure Optional Resend Alerts:** Verify your sending domain in Resend and add `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, and `NOTIFY_EMAIL_FROM` in `.env.local` / Vercel if you want instant email notifications.

### Vercel & GitHub Dashboard Checklist
- [ ] **Protect Vercel Preview Deployments:** Enable **Vercel Authentication** on Preview deployments so staging links cannot be publicly browsed or indexed.
- [ ] **Scope Environment Variables Strictly:** Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM`, and optional `TURNSTILE_SECRET_KEY` strictly in Vercel project settings (scoped to **Production** vs **Preview**). Never prefix secrets with `NEXT_PUBLIC_`.
- [ ] **Enforce Git Branch Protection & 2FA:** Enable branch protection on `main`/`master` requiring PR reviews and passing `npm run lint` + `npm run build`, and enable 2FA on both GitHub and Vercel.
- [ ] **HTTPS & Domain Settings:** Configure your custom production domain in Vercel with HTTPS enforced and verify `siteConfig.url` in `config/site.ts` matches your live HTTPS origin.
- [ ] **Replace Content Placeholders:** Update `siteConfig.url`, emails, `WHATSAPP_COMMUNITY_LINK`, partner names, and legal copy (`data/legal.ts`) before launch.

---

## 4. Ongoing Deployment Checklist

1. Run `npm ci` and `npm audit`.
2. Run `npx next typegen && npx tsc --noEmit && npm run lint && npm run build`.
3. Verify `.gitignore` still excludes `.env*` (except `!.env.example`) and run `git status`.
4. Run `BASE_URL=https://your-staging-url bash scripts/test-api.sh` (or against localhost) and `curl -I` to confirm headers, DB writes, duplicate `409`, Origin `403`, honeypot silent `200`, and rate limit `429`.
