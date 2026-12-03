# Disha Water site redesign (short design)

## Intent
Site is read by business owners (B2B buyers) judging whether Disha can handle their plant. Keep ALL existing pages and content; modernise the look and fix the tech around it.

## Goals
- Same 7 routes, same copy/sections/data, new modern visual layer.
- Fast: route lazy-loading, compressed local images (no Pexels hotlinks, no 367 kB JPG).
- SEO basics: per-route title/meta, OG tags, favicon, robots.txt, sitemap.xml, LocalBusiness JSON-LD.
- Cleaner code: remove duplicate Header/Button, collapse repeated route wrappers, lint+build stay green.
- Accessibility: alt text, focus states, contrast, reduced-motion respected.
- Conversion: "Request a quote" CTA in header/hero, click-to-call, WhatsApp button (number from owner).

## Non-goals
Next.js migration, new pages, new backend, copy rewrite, CMS.

## Anti-goals
Losing any existing content; invented stats/claims; visual flash that slows the site.

## Approaches
1. Polish in place (chosen, owner: "your pick"): keep Vite/React/Tailwind, redesign components.
2. Plus prerender (vite-react-ssg): better SEO, more routing change. Deferred; can add later.
3. Next.js: rewrite for a 7-page site. Rejected.

## Design calls (mine, correctable)
- Style: clean modern B2B: white/slate base, one deep-blue + aqua accent, large type, generous spacing, subtle motion via existing framer-motion. Font: Inter via Google Fonts.
- Tokens go in tailwind.config.js (colours, font) so pages share one look.
- Order of work: tech base (cleanup, tokens, SEO files) -> layout (Header/Footer) -> Home -> other pages -> verify (build, lint, Lighthouse, mobile check).
- Work on branch improve/overall; main untouched.

## Left to builder / owner input
- Phone and WhatsApp number, logo file, real stats (500+, 15+, ISO) to confirm. Existing values kept until told otherwise.
