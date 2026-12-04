# Disha Admin Panel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Single-admin panel (ported from `~/Desktop/Personal/LNG`) to manage Disha products, previous works, site numbers/contact details, testimonials, enquiries, with metrics and an audit log.

**Architecture:** Next 15 route handlers + MongoDB. Public pages (server components, `force-dynamic`) read content through `lib/content/*` which falls back to built-in defaults when no DB. Admin = `app/admin/*` (own layout) + `app/api/admin/*`, guarded by a JWT cookie (jose) re-checked in every route against the `admins` collection.

**Tech Stack:** Next 15, React 18, Tailwind 3, mongodb, zod, jose, bcryptjs, @vercel/blob, vitest, tsx.

**Spec:** `docs/superpowers/specs/2026-12-04-admin-panel-design.md`

## Global Constraints

- One admin only. No roles, users, permissions code. `ADMIN_EMAIL`/`ADMIN_PASSWORD` used only by `npm run seed-admin`.
- Env: `MONGODB_URI`, `MONGODB_DB`, `SESSION_SECRET` (>= 32 chars), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `BLOB_READ_WRITE_TOKEN`; local dev DB = local mongod, db name `dishawater`.
- Session cookie name `dwt_admin`, 7 days, httpOnly, sameSite lax, secure in production. Password policy: 10 to 72 bytes. Login limit: 5 attempts / 15 min per (ip,email).
- Every `/api/admin/*` route calls `requireAdmin(request)` first; writes also refuse cross-origin (`isCrossOrigin`) and write an audit entry.
- Public site must render with no DB (fallback to defaults); a DB failure never 500s a public page.
- Uploads: JPEG/PNG/WebP, max 5 MB, type sniffed from bytes; Blob if token else `public/uploads` in dev.
- No em dashes in UI copy. Admin UI uses Disha tokens (chalk, ink, brand blue, Figtree/Bricolage, rounded-3xl cards, rounded-md buttons).
- `npm run build`, `npx tsc --noEmit`, `npm run lint`, `npm test` pass after every task. Branch `feat/admin`; no push without the owner asking.

## Review Focus

- DB down or `MONGODB_URI` unset: public pages and `/api/enquiry` still work (enquiry falls back to email only); admin shows a clear error. Test in Task 4 (content fallback) and Task 6.
- Unauthenticated hit on every admin page/API returns redirect/401. Test in Task 2.
- Enquiry saved but Resend fails: enquiry stays in the inbox, visitor sees success only if saved or emailed. Test in Task 6.
- Product/project with empty optional fields or very long text: schema rejects over-length, empty list renders nothing broken. Test in Task 4.
- Admin deletes the last product: public page shows empty-state, not a crash (does not silently fall back to defaults once the collection has been seeded). Test in Task 4.
- Image upload with wrong content (renamed .exe) rejected. Test in Task 3.

---

### Task 1: Foundation, route groups, test setup

**Files:**
- Create: `lib/db/mongo.ts`, `lib/request.ts`, `lib/rate-limit.ts`, `vitest.config.ts`, `app/(site)/layout.tsx`, `.env.example` additions
- Move: `app/{page.tsx,about,mission-vision,services,products,previous-works,contact,industries,process,faq,quote}` into `app/(site)/`
- Modify: `app/layout.tsx` (keep html/body/fonts only), `app/not-found.tsx` (include Header/Footer), `package.json` scripts (`test`, `seed`, `seed-admin`)

**Interfaces:**
- Produces: `getDb(): Promise<Db>` (lazy indexes: admins.email unique, enquiries createdAt/read, events TTL 13 months, rate_limits TTL + unique, products/projects/testimonials `order`); `hasDb(): boolean` (true iff `MONGODB_URI` and `MONGODB_DB` set); `clientIp(headers)`, `isCrossOrigin(request)`; `hit(key, limit, windowMs): Promise<{allowed, remaining}>`.

- [ ] **Step 1:** `npm i mongodb zod jose bcryptjs @vercel/blob`, `npm i -D vitest tsx @types/bcryptjs`; port the three LNG files, rename global cache keys to `_dwtMongo`, drop books/roles indexes.
- [ ] **Step 2:** `git mv` public routes into `app/(site)/`; `(site)/layout.tsx` renders Header, `<main>`, Footer and the LocalBusiness JSON-LD currently in root layout; root layout keeps fonts/metadata/body.
- [ ] **Step 3:** Verify: `npm run build` lists all 11 routes unchanged, `node scripts/smoke.mjs` ok, home page still shows header and footer.
- [ ] **Step 4:** Start local mongod (`mongod --dbpath ~/.local/share/dishawater-mongo --bind_ip 127.0.0.1 --port 27017` in background); write `.env.local` with `MONGODB_URI=mongodb://127.0.0.1:27017`, `MONGODB_DB=dishawater`, a generated `SESSION_SECRET`.
- [ ] **Step 5:** Commit `feat(admin): foundation, route groups, db helpers`.

### Task 2: Single-admin auth

**Files:**
- Create: `lib/auth/{session,password,admin-repo,require-admin}.ts`, `middleware.ts`, `app/api/admin/{login,logout,password}/route.ts`, `app/admin/login/page.tsx`, `app/admin/layout.tsx` (shell with sidebar + sign out), `app/admin/page.tsx` (dashboard stub), `scripts/seed-admin.ts`
- Test: `lib/auth/session.test.ts`, `lib/auth/password.test.ts`, `lib/auth/guard.test.ts`

**Interfaces:**
- Produces: `SESSION_COOKIE = "dwt_admin"`; `createSessionToken(adminId): Promise<string>`; `readSessionToken(token?): Promise<{adminId}|null>`; `hashPassword`, `verifyPassword`, `passwordPolicy(plain): string|null`, `DUMMY_HASH`; `findAdminByEmail/findAdminById/createAdmin(email, hash)/setPasswordHash/countAdmins`; `requireAdmin(request): Promise<{adminId,email}|Response>`; `requireAdminPage(): Promise<{adminId,email}>` (redirects to `/admin/login`).

- [ ] **Step 1:** Write failing tests: token round trip returns adminId; tampered/expired/empty token returns null; secret shorter than 32 throws; `passwordPolicy("short")` returns message, 10 chars returns null, 73-byte string returns message; `verifyPassword("x","garbage")` is false.
- [ ] **Step 2:** `npm test` fails (modules missing).
- [ ] **Step 3:** Port LNG auth files with role/permission code removed; `middleware.ts` matcher `/admin/:path*`, `/api/admin/:path*`, allows `/admin/login` and POST `/api/admin/login`; login route ported (rate limit, DUMMY_HASH, audit later in Task 3 via an `audit` import that Task 3 creates: use a no-op placeholder `lib/audit/log.ts` exporting `audit()` now).
- [ ] **Step 4:** Guard test: with no cookie, `requireAdmin(new Request(url))` returns a 401 Response (mock `findAdminById`).
- [ ] **Step 5:** `scripts/seed-admin.ts` creates or updates the single admin from env (refuses if password fails policy). Run it; verify login with curl returns `{"ok":true}` and sets `dwt_admin`; wrong password 401.
- [ ] **Step 6:** `npm test` passes; commit `feat(admin): single-admin auth and login`.

### Task 3: Audit log, uploads, analytics events

**Files:**
- Create: `lib/audit/{repo,log}.ts` (replace placeholder), `lib/uploads/{validate,dir}.ts`, `app/api/admin/upload/route.ts`, `lib/events/{schema,repo,visitor}.ts`, `app/api/events/route.ts`, `components/AnalyticsTracker.tsx` (mounted in `(site)/layout.tsx`), `lib/metrics/repo.ts`
- Test: `lib/audit/chain.test.ts`, `lib/uploads/validate.test.ts`, `lib/events/visitor.test.ts`

**Interfaces:**
- Produces: `audit(request, actor:{adminId,email?}, action: AuditAction, target?:{type,id?,label?}): Promise<void>` (never throws); `AuditAction` = `login_success|login_failed|logout|password_changed|product_created|product_updated|product_deleted|project_created|project_updated|project_deleted|testimonial_created|testimonial_updated|testimonial_deleted|settings_updated|enquiry_updated`; `listAudit(page,pageSize)`, `verifyAuditChain()`; `validateCover({type,size,name,bytes})` (ported name kept); `getMetrics(days=30): Metrics {pageViews, visitors, enquiriesSent, daily[], topPages[], devices[], enquiriesTotal}`; event types `page_view`, `enquiry_sent`.

- [ ] **Step 1:** Tests: `validateCover` rejects text/exe bytes labelled image/png, accepts real PNG/JPEG/WebP magic bytes, rejects > 5 MB and empty; chain test (pure, export `hashOf`): changing any field changes hash; `isBot("")` true, `isBot("curl/8")` true, Chrome UA false; `visitorHash` differs across days.
- [ ] **Step 2:** Port audit repo/log, uploads, events, metrics (page_view and enquiry_sent only; top pages instead of top books). Tracker skips `/admin` and honours DNT.
- [ ] **Step 3:** Wire `audit()` calls into login/logout/password routes.
- [ ] **Step 4:** Verify: upload a PNG via curl with the session cookie returns `/uploads/<uuid>.png` and the file exists; upload renamed text file returns 400; login then `verifyAuditChain()` ok.
- [ ] **Step 5:** `npm test` passes; commit `feat(admin): audit log, uploads, analytics`.

### Task 4: Content layer and public pages read the DB

**Files:**
- Create: `lib/content/{defaults,schemas,products,projects,settings,testimonials,index}.ts`, `scripts/seed.ts`
- Modify: `app/(site)/products/page.tsx`, `app/(site)/previous-works/page.tsx` (+ `components/PreviousWorksView.tsx` takes props), `app/(site)/page.tsx` (stats), `components/Footer.tsx`, `app/(site)/contact/page.tsx`, `app/(site)/quote/page.tsx`, `app/(site)/faq/page.tsx`, `lib/site.ts` (keep as defaults)
- Test: `lib/content/content.test.ts`

**Interfaces:**
- Types: `Product {id, category, description, image, items: string[], order, published}`; `Project {id, title, category: "municipal"|"industrial"|"commercial"|"educational"|"corporate"|"residential", status: "Completed"|"Ongoing", description, client, location, capacity, features: string[], image, order, published}`; `Testimonial {id, name, role, quote, order, published}`; `SiteSettings {homeStats: {number,label}[4], worksStats: {number,label}[4], phones: string[], email, address, hours: string[]}`.
- Produces: `getProducts()`, `getProjects()`, `getTestimonials()`, `getSettings()` (all `Promise`, published only for the first three, sorted by `order`); each returns defaults when `!hasDb()` or the read throws, but returns `[]` when the collection was seeded and is now empty (seed writes a `meta` doc `{key:"seeded:<collection>"}`); zod schemas `productSchema`, `projectSchema`, `testimonialSchema`, `settingsSchema` with max lengths (text 4000, short 150, list items <= 30 x 100).
- Pages: add `export const dynamic = "force-dynamic"`; testimonials section hidden when none.

- [ ] **Step 1:** Extract current products (7), projects (9), home stats (4), works stats (4), contact details into `defaults.ts` verbatim.
- [ ] **Step 2:** Tests: with no `MONGODB_URI`, `getProducts()` equals defaults; schema rejects 5000-char description, accepts empty `items`; `settingsSchema` requires exactly 4 home stats.
- [ ] **Step 3:** Implement repos and seed script (idempotent: inserts only when collection empty and not marked seeded; marks seeded).
- [ ] **Step 4:** Switch pages to the getters; `PreviousWorksView` receives `projects`, `stats`, `testimonials` props; Footer, contact, quote, FAQ read `getSettings()` (phones, email, address, hours).
- [ ] **Step 5:** Verify with DB unset: smoke test passes and pages identical to before; with local DB seeded: same content shown; change a value directly in Mongo and reload: page updates.
- [ ] **Step 6:** Commit `feat(admin): content layer and DB-backed public pages`.

### Task 5: Admin CRUD for products, projects, testimonials, site settings

**Files:**
- Create: `lib/admin/collections.ts` (kind map), `app/api/admin/[kind]/route.ts` (POST), `app/api/admin/[kind]/[id]/route.ts` (PATCH, DELETE) for kinds `products|projects|testimonials`, `app/api/admin/settings/route.ts` (PUT), `components/admin/{Field,ImageUpload,ListEditor,ConfirmDelete}.tsx`, `app/admin/{products,projects,testimonials,settings}/page.tsx` and `.../new/page.tsx`, `.../[id]/page.tsx` (edit), `components/admin/{ProductForm,ProjectForm,TestimonialForm,SettingsForm}.tsx`
- Test: `lib/admin/collections.test.ts`

**Interfaces:**
- Consumes: Task 2 `requireAdmin`, Task 3 `audit`, `validateCover` route, Task 4 schemas and repos (`createX`, `updateX`, `deleteX`, `listAllX` incl. unpublished).
- Produces: JSON API `POST /api/admin/{kind}` returns `{id}`; `PATCH`/`DELETE` by id; settings `PUT`. All call `revalidatePath("/", "layout")` after writes.

- [ ] **Step 1:** Tests: kind map rejects unknown kind (`"admins"`); API handler returns 401 without session, 403 on cross-origin POST, 400 with schema errors (mock repos).
- [ ] **Step 2:** Implement generic handlers + audit calls (`product_created` etc.).
- [ ] **Step 3:** Build the list pages (table with published toggle, order, edit/delete) and forms (image upload preview, repeatable "variants/features" list editor, reorder via numeric order field).
- [ ] **Step 4:** Verify by curl + browser screenshot: create a product with an uploaded image, it appears on `/products`; hide it, it disappears; edit a home stat, `/` shows it; add a testimonial, it shows on `/previous-works`; delete works.
- [ ] **Step 5:** Commit `feat(admin): products, projects, testimonials, site settings`.

### Task 6: Enquiries inbox

**Files:**
- Create: `lib/enquiries/{repo,schema}.ts`, `app/api/admin/enquiries/[id]/route.ts` (PATCH read), `app/admin/enquiries/page.tsx`
- Modify: `app/api/enquiry/route.ts` (save then email), `components/EnquiryForm.tsx` (pass `source`), `app/admin/page.tsx` (counts)
- Test: `lib/enquiries/schema.test.ts`

**Interfaces:**
- Produces: `saveEnquiry(e): Promise<string|null>` (null when no DB or write fails, never throws), `listEnquiries(page,size)`, `setEnquiryRead(id, read)`, `countUnread()`. Enquiry `{name,email,phone,company,service,message,source:"contact"|"quote"|"home",read:false,createdAt}`.

- [ ] **Step 1:** Tests: schema trims, requires name/message/valid email, truncates over-length.
- [ ] **Step 2:** `/api/enquiry`: validate, `saveEnquiry`, send Resend email (if key), respond `ok` when saved OR emailed; 502 only if both failed. Record `enquiry_sent` event.
- [ ] **Step 3:** Inbox page: newest first, unread badge, expand message, mark read/new, no delete. Dashboard shows unread count.
- [ ] **Step 4:** Verify: submit from the site form, see it in the inbox and in the email; stop mongod: submission still emails, visitor sees success; stop email key: saved and shown in inbox.
- [ ] **Step 5:** Commit `feat(admin): enquiries inbox`.

### Task 7: Dashboard, metrics, audit pages, password

**Files:**
- Create: `app/admin/{metrics,audit,password}/page.tsx`, `components/admin/BarChart.tsx`
- Modify: `app/admin/page.tsx`

- [ ] **Step 1:** Dashboard: counts (products, projects, unread enquiries, visitors 30d) and quick links.
- [ ] **Step 2:** Metrics: 30-day views bar chart, visitors, top pages, devices, enquiries; Audit: paged table plus "Log intact"/"Broken at #n" from `verifyAuditChain`; Password: current + new, policy message, audit `password_changed`.
- [ ] **Step 3:** Verify with browser screenshots (login page, dashboard, each list/form, metrics, audit) at 1280 and 390 px; no horizontal scroll.
- [ ] **Step 4:** Commit `feat(admin): dashboard, metrics, audit, password`.

### Task 8: Verification and docs

- [ ] **Step 1:** `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build` all clean.
- [ ] **Step 2:** End to end on local DB: seed, seed-admin, login, create/edit/delete each content kind, enquiry round trip, wrong-password lockout after 5 tries, every admin URL logged out redirects to login, public smoke test with DB stopped.
- [ ] **Step 3:** Update `.env.example` and add `docs/ADMIN.md` (setup on Atlas: env vars, `npm run seed`, `npm run seed-admin`, Vercel Blob token).
- [ ] **Step 4:** Final whole-branch review by a fresh reviewer; fix Critical/Important; commit.
