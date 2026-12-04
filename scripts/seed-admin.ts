// Creates or updates the single admin from ADMIN_EMAIL / ADMIN_PASSWORD (run via `npm run seed-admin`).
import { findAdminByEmail, createAdmin, countAdmins, setPasswordHash } from "@/lib/auth/admin-repo";
import { hashPassword, passwordPolicy } from "@/lib/auth/password";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD");
  const policy = passwordPolicy(password);
  if (policy) throw new Error(policy);
  const hash = await hashPassword(password);
  const existing = await findAdminByEmail(email);
  if (existing) {
    await setPasswordHash(existing.id, hash);
    console.log(`Updated password for ${existing.email}`);
  } else if ((await countAdmins()) > 0) {
    throw new Error("An admin with a different email already exists. This site has one admin only.");
  } else {
    await createAdmin(email, hash);
    console.log(`Created admin ${email}`);
  }
  process.exit(0);
}
main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
