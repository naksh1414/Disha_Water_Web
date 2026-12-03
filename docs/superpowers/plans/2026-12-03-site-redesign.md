# Disha Water Next.js Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the Vite SPA to Next.js 15, redesign every existing page in a modern B2B style, add 4 new pages, fix SEO/perf/a11y.

**Architecture:** App Router, server components by default; `"use client"` only for Header (menu state), animation wrapper, and the two forms. Tailwind 3 tokens in `tailwind.config.ts`. Content stays as data inside each page, moved verbatim.

**Tech Stack:** Next.js 15, React 18+, TypeScript, Tailwind 3, framer-motion, lucide-react, @emailjs/browser, next/image, next/font (Inter).

**Spec:** `docs/superpowers/specs/2026-12-03-site-redesign-design.md`

## Global Constraints

- Keep all 7 URLs: `/`, `/about`, `/mission-vision`, `/services`, `/products`, `/previous-works`, `/contact`.
- New URLs: `/industries`, `/process`, `/faq`, `/quote`.
- All existing copy, product data, project data, team data preserved verbatim (moved, not rewritten).
- No invented stats, clients, certifications. Existing "500+", "15+", "ISO" values kept but listed in the final report for owner confirmation.
- Palette: slate/white base, deep blue (`brand-700`) + aqua (`accent-500`). Font Inter via `next/font`.
- Contact details: `+91 9899170571`, `+91 9873355052`, `rahulgarg365@yahoo.co.in` (from existing site).
- EmailJS ids come from `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`; never hard-coded.
- `npm run build` and `npm run lint` pass after every task.
- Branch `improve/overall` only; no push to `main`.

## Review Focus

- EmailJS env vars unset: form must show a clear error, not crash or fake success (today the form ships `YOUR_SERVICE_ID` placeholders, so it never worked).
- Mobile 360px width: no horizontal scroll on any page; nav menu usable.
- `prefers-reduced-motion`: animations disabled.
- Unknown URL: custom `not-found` page, not blank.
- Images: every `<img>` has alt; no remote Pexels hotlinks remain.

---

### Task 1: Next.js scaffold and asset move

**Files:**
- Create: `next.config.mjs`, `tailwind.config.ts` (replaces `.js`), `app/layout.tsx`, `app/globals.css`, `app/not-found.tsx`, `public/images/*`, `scripts/smoke.mjs`
- Modify: `package.json`, `tsconfig.json`, `postcss.config.js`, `.gitignore`
- Delete: `index.html`, `vite.config.ts`, `vercel.json`, `tsconfig.app.json`, `tsconfig.node.json`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`, `src/assets/21791.png` if unused

**Interfaces:**
- Produces: Tailwind tokens `brand-50..900`, `accent-400/500/600`; CSS var `--font-inter`; images at `/images/<name>`; `app/layout.tsx` default export `RootLayout({children})` rendering `<Header/><main>{children}</main><Footer/>` (components arrive in Task 2).

- [ ] **Step 1:** Swap deps: remove `vite`, `@vitejs/plugin-react`, `react-router-dom`, `react-intersection-observer`; add `next@15`; scripts `dev`, `build`, `start`, `lint` = `next lint`.
- [ ] **Step 2:** Move `src/assets/*` to `public/images/`; convert the two JPGs to webp (`cwebp -q 80`); target each file < 120 kB.
- [ ] **Step 3:** Write `scripts/smoke.mjs`: starts nothing; takes base URL arg, fetches every route in the Global Constraints lists, asserts status 200 and a non-empty `<title>` unique per route. Run against `next start` later.
- [ ] **Step 4:** `app/layout.tsx` with Inter via `next/font/google`, `metadata` (title template `%s | Disha Water Treatments Pvt Ltd`, description from old `index.html`, `metadataBase` from `NEXT_PUBLIC_SITE_URL`), LocalBusiness JSON-LD script.
- [ ] **Step 5:** Run `npm install && npm run build`. Expected: builds with placeholder `app/page.tsx` returning `<h1>Disha</h1>`.
- [ ] **Step 6:** Commit `feat: scaffold Next.js app`.

### Task 2: Shared UI, SEO files, cleanup

**Files:**
- Create: `components/Header.tsx` (client), `components/Footer.tsx`, `components/Button.tsx`, `components/Card.tsx`, `components/Reveal.tsx` (client), `components/PageHero.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg`, `lib/site.ts`, `lib/nav.ts`
- Delete: `src/components/Common/*`, `src/components/Layout/*`, `src/index.css` (keep only used keyframes in `globals.css`)

**Interfaces:**
- Produces: `NAV: {name:string; href:string}[]` in `lib/nav.ts` (existing 6 + Industries, Process, FAQ; Contact as CTA); `SITE: {name, phone:[string,string], email, url}` in `lib/site.ts`; `Button({href?, variant:'primary'|'ghost', children})`; `Reveal({children, delay?, direction?})` honoring reduced motion; `PageHero({title, subtitle, eyebrow?})`.
- `sitemap.ts` lists every route in Global Constraints.

- [ ] **Step 1:** Implement `Reveal` with framer-motion `useReducedMotion`; assert-free, verified in Task 9.
- [ ] **Step 2:** Header: sticky, `usePathname` active state, mobile menu with `aria-expanded`, header CTA "Request a Quote" -> `/quote`, click-to-call `tel:` link in the top bar.
- [ ] **Step 3:** Footer: contact data from `SITE`; replace the two `href="#"` social links with real links only if owner supplies them, otherwise remove them.
- [ ] **Step 4:** `sitemap.ts`, `robots.ts` (allow all, sitemap URL), `icon.svg` drop-shaped brand icon.
- [ ] **Step 5:** `npm run build && npm run lint`; commit `feat: shared layout, SEO files`.

### Task 3: Home redesign

**Files:** Create `app/page.tsx`, `components/home/*`; reference old `src/components/Pages/Home.tsx` (delete after move).

**Interfaces:** Consumes `Button`, `Reveal`, `Card`. Existing data arrays `features`, `services`, `stats` move verbatim; service images become local `/images/...` files (Pexels hotlinks replaced with owned/local images; if none fit, use brand gradient placeholders and flag in report).

- [ ] **Step 1:** Sections in order: hero (headline from existing copy, CTAs Request a Quote + Our Work), stats strip, features, services, final CTA band.
- [ ] **Step 2:** `export const metadata` with unique title/description.
- [ ] **Step 3:** Build, lint, commit `feat: redesign home`.

### Task 4: About and Mission & Vision

**Files:** Create `app/about/page.tsx`, `app/mission-vision/page.tsx`; move data from old pages verbatim.

- [ ] **Step 1:** Port each page onto `PageHero` + new card/section styling; per-page `metadata`.
- [ ] **Step 2:** Every team/facility image gets `next/image` with real alt text (team member name; facility description).
- [ ] **Step 3:** Build, lint, commit.

### Task 5: Services and Products

**Files:** Create `app/services/page.tsx`, `app/products/page.tsx`; product images from `/images/`.

- [ ] **Step 1:** Port data verbatim; products grid uses `next/image` with `sizes`; services layout alternating rows.
- [ ] **Step 2:** `metadata` per page; build, lint, commit.

### Task 6: Previous Works

**Files:** Create `app/previous-works/page.tsx`.

- [ ] **Step 1:** Port project data verbatim; card layout with client/category/location emphasised; `next/image` for project images (remote hosts, if any remain, added to `images.remotePatterns` in `next.config.mjs`).
- [ ] **Step 2:** `metadata`; build, lint, commit.

### Task 7: Contact page and shared form logic

**Files:** Create `app/contact/page.tsx`, `components/EnquiryForm.tsx` (client), `lib/sendEnquiry.ts`, `.env.example`.

**Interfaces:**
- Produces: `sendEnquiry(data: EnquiryData): Promise<void>` throws `Error('Email service not configured')` when any `NEXT_PUBLIC_EMAILJS_*` var is missing; `EnquiryForm({variant:'contact'|'quote'})`.
- `EnquiryData = {name,email,phone,company,service,message}` (same fields as current form).

- [ ] **Step 1:** Port contact info cards (phones, email, address, hours) verbatim; map iframe keeps `loading="lazy"` and a `title`.
- [ ] **Step 2:** Implement `sendEnquiry` and `EnquiryForm` with idle/sending/success/error states, labelled inputs, `aria-live` status.
- [ ] **Step 3:** Smoke check: with env unset, submitting shows the error state (manual or Playwright check noted in Task 9).
- [ ] **Step 4:** Add `.env.example` with the 4 variables; build, lint, commit.

### Task 8: New pages

**Files:** Create `app/industries/page.tsx`, `app/process/page.tsx`, `app/faq/page.tsx`, `app/quote/page.tsx`.

- [ ] **Step 1:** `/industries`: sector cards built only from sectors already named in existing copy (residential, commercial, industrial, municipal) each linking to `/quote`.
- [ ] **Step 2:** `/process`: 4 steps (Site survey, Design, Installation, Maintenance/AMC) with neutral descriptions, no timelines or numbers.
- [ ] **Step 3:** `/faq`: accordion via `<details>`; questions answerable from existing site content; FAQPage JSON-LD.
- [ ] **Step 4:** `/quote`: `EnquiryForm variant="quote"` plus call/email block.
- [ ] **Step 5:** Mark all copy in a `// REVIEW COPY` comment at file top for owner review; build, lint, commit.

### Task 9: Verification

- [ ] **Step 1:** `npm run build && npm run lint && npx tsc --noEmit`. Expected: all pass, zero errors.
- [ ] **Step 2:** `npm run start &` then `node scripts/smoke.mjs http://localhost:3000`. Expected: 11 routes 200, unique titles; `/nope` returns 404.
- [ ] **Step 3:** `grep -rn "pexels\|YOUR_SERVICE_ID\|href=\"#\"" app components lib` returns nothing.
- [ ] **Step 4:** Lighthouse (mobile) on `/`, `/services`, `/contact`; target Performance >= 90, Accessibility >= 95, SEO >= 95. Record scores.
- [ ] **Step 5:** Check 360px width for horizontal scroll and reduced-motion behaviour in a browser.
- [ ] **Step 6:** Write report listing unverifiable claims (500+, 15+, ISO, 24/7), missing inputs (logo, WhatsApp, social links, EmailJS ids), new-page copy to review. Commit.
