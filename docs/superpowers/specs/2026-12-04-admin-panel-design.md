# Disha admin panel (short design)

## Intent
Owner edits the Disha site without code: products, previous works, site numbers, testimonials; tracks enquiries and visitors. Same panel as the LNG publisher site (`~/Desktop/Personal/LNG`), minus roles and users: exactly one admin.

## Goals
- Admin at `/admin`: login/logout, change password, dashboard, Products CRUD, Previous Works CRUD, Site numbers editor, Enquiries inbox (new/read), Testimonials CRUD, Metrics (30 days), Audit log (hash chain).
- Public pages read from MongoDB, fall back to today's built-in content when DB is empty or down; a seed script loads current content.
- Enquiry forms save to DB and still send the Resend email; email failure does not lose the enquiry.
- Image upload: Vercel Blob when `BLOB_READ_WRITE_TOKEN` set, else `public/uploads` in dev.
- Admin writes revalidate the affected public pages.

## Non-goals
Roles, users, multi-admin, password reset by email, series/books hierarchy, WhatsApp enquiry flow, flipbooks, QR scanner.

## Anti-goals
Site breaking when DB is down; admin routes reachable without a valid session; losing an enquiry because email failed.

## Constraints
Disha stack: Next 15, React 18, Tailwind 3 (LNG is Next 16 / React 19 / Tailwind 4 / pnpm), npm. Port logic (auth, repos, audit, metrics, upload) and re-style UI with Disha components. MongoDB Atlas free tier (owner's choice). Env: `MONGODB_URI`, `MONGODB_DB`, `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` (seed only), `BLOB_READ_WRITE_TOKEN`.

## Approaches
1. Port LNG code onto MongoDB (CHOSEN): reuse tested logic, same data patterns.
2. Rewrite on Postgres: rejected, all repo code redone.
3. Headless CMS (Sanity etc.): rejected, owner asked for the LNG panel.

## Calls (mine, correctable)
- Single admin = one `admins` doc created by `npm run seed-admin`; session via signed cookie (jose), bcrypt hash; login rate-limited.
- Collections: products, projects, stats, testimonials, enquiries, audit, events, admins.
- Admin UI uses Disha tokens (chalk bg, blue accent, Bricolage/Figtree), simple sidebar layout.
- Admin routes: middleware-style guard in layout + every API route checks session.
- Order: DB+auth -> content repos + seed -> public pages read DB -> admin CRUD UI -> enquiries/testimonials -> metrics/audit -> tests/verify.
