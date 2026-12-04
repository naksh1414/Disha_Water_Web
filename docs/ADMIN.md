# Disha admin panel

Sign in at `/admin`. One admin only. Manage: Products, Previous works, Testimonials, Site numbers (home and Previous Works figures, phones, email, address, hours), Enquiries, Metrics, Audit log, Password.

## First-time setup

1. Create a free MongoDB Atlas cluster. Add a database user. Network access: allow `0.0.0.0/0` (Vercel has no fixed IPs).
2. Set the environment variables from `.env.example` (locally in `.env.local`, on Vercel under Project Settings, Environment Variables): `MONGODB_URI`, `MONGODB_DB`, `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `BLOB_READ_WRITE_TOKEN`.
3. In Vercel, Storage, create a Blob store and connect it to the project; it provides `BLOB_READ_WRITE_TOKEN`.
4. Load the current site content and create the admin (run against the Atlas database):
   ```bash
   npm run seed         # products, projects and numbers, safe to re-run
   npm run seed-admin   # creates the admin from ADMIN_EMAIL / ADMIN_PASSWORD
   ```
   `tsx` reads `.env.local`. Change the password in the panel afterwards (Password page) and remove `ADMIN_PASSWORD` from the environment.
5. Redeploy.

## How the public site behaves

- Pages read from MongoDB on every request. Changes in the panel show immediately.
- With no database (or if it is down) the site shows its built-in content, so it never goes blank. Once the admin has added or removed items in a section, that section shows only what the admin set.
- Testimonials: the section is hidden until you add a real one.
- Enquiries are saved to the database and emailed through Resend. If one of the two fails the visitor still sees success; both failing shows an error.

## Local development

`mongod --dbpath ~/.local/share/dishawater-mongo --bind_ip 127.0.0.1`, then `MONGODB_URI=mongodb://127.0.0.1:27017`, `MONGODB_DB=dishawater` in `.env.local`. Uploads go to `public/uploads` (git-ignored) when there is no Blob token.

## Security notes

- Session cookie `dwt_admin` (httpOnly, sameSite lax, 7 days). Every `/api/admin/*` route re-checks the session in the database; writes also refuse cross-origin requests.
- Login: 5 attempts per 15 minutes per IP and email. Passwords hashed with bcrypt (cost 12), 10 to 72 characters.
- Audit log: append-only hash chain; the Audit page shows "Log intact" or the first broken entry.
- Uploads: JPEG, PNG, WebP only, 5 MB, type checked from the file bytes. Vercel limits request bodies to 4.5 MB. Self-hosting with `UPLOAD_DIR` and no Blob token needs a reverse proxy that serves `/uploads` from that folder.
- A password change ends every other signed-in session. Login is limited per IP+email and per email alone.

## Admin address (admin.dishawater.com)

The admin is served from its own host with clean URLs: `https://admin.dishawater.com/login`. `/admin/...` on `www.dishawater.com` redirects there; the public site is not reachable on the admin host. Localhost and `*.vercel.app` previews still use `/admin/login`.

1. Vercel: Project, Settings, Domains, add `admin.dishawater.com` (same project as the website).
2. DNS: add the record Vercel shows (usually a CNAME `admin` pointing to `cname.vercel-dns.com`).
3. Optional env `ADMIN_HOST` to use a different host name. Redeploy.

Local test: open `http://admin.localhost:3000/` (browsers resolve `*.localhost`).
