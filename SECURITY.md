# Security Audit & Hardening Report — Brandly

**Target:** Brandly Next.js App Router frontend (Vercel deployment)  
**Audit Date:** December 8, 2026  

---

## 1. Summary of Findings (Before vs. After)

| Severity | Area | Finding (Before) | Fix Applied (After) | Status |
|---|---|---|---|---|
| **High** | HTTP Headers & CSP | No `headers()` in `next.config.ts`; missing `CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`; `X-Powered-By` header exposed. | Added strict global & `/api/*` security headers in `next.config.ts`, set `poweredByHeader: false`, added `Cache-Control: no-store` and `X-Robots-Tag: noindex, nofollow` on `/api/:path*`. | Fixed |
| **High** | API Abuse & Origin Controls | `/api/creators`, `/api/brands`, and `/api/contact` lacked rate limiting, body size limits, CSRF/Origin checks, strict method (`405`) & `Content-Type` (`415`) guards, and bot/spam checks. | Implemented origin verification (`403`), strict `application/json` enforcement (`415`), `405 Method Not Allowed` (`Allow: POST`), 16 KB body size limit (`413`), 5 req / 10 min per-IP rate limiting (`429`), honeypot + minimum fill-time check (`1.5s`), and Turnstile verification hook (`lib/apiValidation.ts`, `lib/rateLimit.ts`, `lib/captcha.ts`). | Fixed |
| **High** | Input Validation & Injection | Zod schemas allowed arbitrary unknown fields, lacked enum allowlists on selects/chips, omitted string max lengths on several fields, allowed non-HTTP URLs, and lacked formula-injection protection for Sheets. | Converted schemas to `z.strictObject` (`lib/validations/*`), enforced enum allowlists (`lib/validations/helpers.ts`), added max lengths, enforced `http:`/`https:` URL schemes and server-side `consent === true`, and added `sanitizeSpreadsheetCell` / `sanitizeRecordForSheet` (`lib/sanitize.ts`). | Fixed |
| **High** | PII in Server Logs | API routes logged submitted names, company names, and Instagram handles to `console.info`. | Stripped all PII from API route logs; routes now log only `{ referenceId }` (`app/api/*/route.ts`). | Fixed |
| **Medium** | Error Handling & Source Maps | No `app/error.tsx` or `app/global-error.tsx` boundaries; `productionBrowserSourceMaps` and `images.remotePatterns` not locked explicitly; `Math.random()` used for reference IDs. | Added generic `app/error.tsx` and `app/global-error.tsx` (zero stack/error details exposed), set `productionBrowserSourceMaps: false` and `images: { remotePatterns: [] }`, and switched `generateReferenceId` to Node `crypto.randomBytes`. | Fixed |
| **Medium** | External Links & Config URLs | `CreatorRegistrationForm.tsx` had two `target="_blank"` legal links missing `rel="noopener noreferrer"`; config external links lacked runtime HTTPS checks. | Added `rel="noopener noreferrer"` on `CreatorRegistrationForm.tsx` links and `assertHttpsUrl()` validation in `config/site.ts`. | Fixed |
| **Medium** | Env Hygiene & Dependencies | Missing `.env.example` (`!.env.example` missing in `.gitignore`); `next`, `eslint-config-next`, `tailwindcss`, `@tailwindcss/turbopack`, and `react-hook-form` had patch/minor updates. | Added `.env.example` (placeholders only) with `!.env.example` in `.gitignore`; updated patch/minor dependencies (`next@16.5.1`, `eslint-config-next@16.5.1`, `tailwindcss@4.3.5`, `@tailwindcss/turbopack@4.3.5`, `react-hook-form@7.93.0`); `npm audit` reports 0 vulnerabilities. | Fixed |
| **Low** | Form UX & Privacy Transparency | Missing HTML `autoComplete` hints on forms; stale `"app/about/layout.js"` entry in `tsconfig.json`; Privacy Policy omitted theme localStorage & anti-spam note. | Added semantic `autoComplete` attributes to form inputs, removed dead entry in `tsconfig.json`, and updated `data/legal.ts` Section 2 & 4. | Fixed |

---

## 2. Architecture Notes & Known Limitations

### CSP Trade-Off (`cacheComponents: true` vs. Per-Request Nonces)
- `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`. Per Next.js 16 architecture, statically cached / PPR HTML shells emit inline React Server Component flight scripts (`self.__next_f.push(...)`) plus the `next-themes` theme-flash script, and PPR does not support per-request nonces.
- Therefore, production `Content-Security-Policy` omits `'unsafe-eval'` completely (`'unsafe-eval'` is restricted to `NODE_ENV === "development"` only), locks `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `font-src 'self'` (`next/font/google` self-hosts Manrope locally), `img-src 'self' data: blob:`, and `connect-src 'self'`.
- `script-src` and `style-src` currently retain `'self' 'unsafe-inline'` so static/PPR RSC hydration, the `next-themes` flash-prevention script, and Framer Motion style attributes execute without CSP violations.
- **Future upgrade path:** If strict nonce-based CSP without `'unsafe-inline'` is later mandated, replace `cacheComponents: true` with dynamic SSR via `proxy.ts` per-request nonces passed into `<ThemeProvider nonce={nonce}>`.

### Rate Limiter Scope (In-Memory vs. Distributed Redis)
- `lib/rateLimit.ts` uses **Upstash Redis REST (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`)** automatically when configured, which provides global rate limiting across all Vercel Serverless regions/instances.
- Without those env vars set, it falls back to a bounded **per-instance in-memory Map** (5 requests per 10 minutes per IP per route), which resets on cold starts and does not share counters across concurrent serverless instances.

### Dependency Status
- Updated patch/minor versions: `next@16.5.1`, `eslint-config-next@16.5.1`, `tailwindcss@4.3.5`, `@tailwindcss/turbopack@4.3.5`, `react-hook-form@7.93.0`.
- Outdated **major** devDependencies intentionally **not** upgraded automatically (0 vulnerabilities reported by `npm audit`):
  - `@types/node` (`20.19.43` -> `26.6.11`)
  - `typescript` (`5.9.3` -> `7.0.2`)

---

## 3. Manual Actions Required Before / At Production Launch

### Vercel & GitHub Dashboard Checklist
- [ ] **Protect Vercel Preview Deployments:** Enable **Vercel Authentication** (Deployment Protection -> Standard Protection) on Preview deployments so staging URLs are not publicly indexed or exposed.
- [ ] **Scope Environment Variables Strictly:** Configure production secrets (`SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_PRIVATE_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_TOKEN`, `RESEND_API_KEY`) strictly per Vercel environment (**Production** vs. **Preview** vs. **Development**). Never prefix secrets with `NEXT_PUBLIC_`.
- [ ] **Enforce Git Branch Protection:** Protect `main`/`master` on GitHub — require pull request reviews, disallow force-pushes, and require status checks (`npm run lint`, `npm run build`) before merging.
- [ ] **Enable 2FA Everywhere:** Require hardware/TOTP two-factor authentication on both your **GitHub** and **Vercel** accounts/teams.
- [ ] **HTTPS & Domain Settings:** Configure your custom production domain in Vercel with **HTTPS enforced** (automatic HTTP -> HTTPS redirect), verify `siteConfig.url` in `config/site.ts` matches your live HTTPS domain, and verify HSTS header delivery (`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`) on the custom domain before submitting to HSTS preload lists.

### Optional Production Integrations
- [ ] **Enable Distributed Rate Limiting:** Provision an Upstash Redis / Vercel KV database and add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in Vercel environment variables.
- [ ] **Enable Turnstile CAPTCHA:** Create a Cloudflare Turnstile widget, set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + server-only `TURNSTILE_SECRET_KEY` in Vercel, and pass the widget token from the 3 form components into `postFormPayload(..., { turnstileToken })`.
- [ ] **Wire Database / Email Persistence:** Connect Supabase/Google Sheets/Resend inside `app/api/*/route.ts` `TODO` blocks using server-only environment variables (`result.sheetSafeData` is already sanitized against Google Sheets formula injection).
- [ ] **Finalize Content Placeholders:** Replace `siteConfig.url`, `hello@brandly.example.com`, `creators@brandly.example.com`, `WHATSAPP_COMMUNITY_LINK`, partner placeholder names, and legal copy (`data/legal.ts`) with counsel-reviewed copy before launch.

---

## 4. Ongoing Deployment Checklist

1. Run `npm ci` (verify reproducible lockfile install without mutating `package-lock.json`).
2. Run `npm audit` and address any reported advisories.
3. Run `npx next typegen && npx tsc --noEmit && npm run lint && npm run build`.
4. Confirm `.gitignore` continues to exclude `.env*` (`git status` shows no real `.env.local` files staged).
5. Spot-check response headers (`curl -I https://your-domain.com`) and verify `201` / `400` / `403` / `405` / `413` / `415` / `429` API safeguards in staging before promoting.
