# Disha Water site redesign (short design)

## Intent
Site is read by business owners (B2B buyers) judging whether Disha can handle their plant. Keep ALL existing pages and content; modernise the look and fix the tech around it.

## Goals
- Same 7 routes, same copy/sections/data, new modern visual layer.
- New pages (owner allowed), B2B-focused, proposed: /industries (sectors served), /process (survey -> design -> install -> AMC), /faq, /quote (dedicated quote request form, reuses EmailJS). Copy drafted from existing site content only; no invented stats, clients or certifications. Owner reviews copy before publish.
- Fast: per-route code split via Next, compressed local images (no Pexels hotlinks, no 367 kB JPG).
- SEO basics: per-route title/meta, OG tags, favicon, robots.txt, sitemap.xml, LocalBusiness JSON-LD.
- Cleaner code: remove duplicate Header/Button, collapse repeated route wrappers, lint+build stay green.
- Accessibility: alt text, focus states, contrast, reduced-motion respected.
- Conversion: "Request a quote" CTA in header/hero, click-to-call, WhatsApp button (number from owner).

## Non-goals
New backend, rewrite of existing copy, CMS.

## Anti-goals
Losing any existing content; invented stats/claims; visual flash that slows the site.

## Approaches
1. Polish in place (Vite SPA): cheapest, weaker per-page SEO. Not chosen.
2. Plus prerender (vite-react-ssg): middle path. Not chosen.
3. Migrate to Next.js (CHOSEN by owner): static HTML per route, metadata API, next/image, next/font. Bigger change, accepted.

## Design calls (mine, correctable)
- Next.js: App Router, latest stable 15.x, TypeScript, Tailwind 3 kept. One `app/<route>/page.tsx` per existing route (same URLs). Pages are server components; animated/interactive parts (framer-motion, Contact form with EmailJS) are small `"use client"` components.
- SEO via Next: `metadata` per route, `app/sitemap.ts`, `app/robots.ts`, `next/image` for local images, `next/font` for Inter, JSON-LD in layout. Old `index.html`, `vercel.json` rewrite, react-router removed.
- Static export not required; Vercel deploy stays.
- Style: clean modern B2B: white/slate base, one deep-blue + aqua accent, large type, generous spacing, subtle motion via existing framer-motion. Font: Inter via Google Fonts.
- Tokens go in tailwind.config.js (colours, font) so pages share one look.
- Order of work: Next scaffold + move content (tokens, layout, SEO files) -> layout (Header/Footer) -> Home -> other pages -> verify (build, lint, Lighthouse, mobile check).
- Work on branch improve/overall; main untouched.

## Left to builder / owner input
- Phone and WhatsApp number, logo file, real stats (500+, 15+, ISO) to confirm. Existing values kept until told otherwise.
