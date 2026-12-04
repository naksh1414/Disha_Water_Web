import AdminNav from "@/components/admin/AdminNav";
import { requireAdminPage } from "@/lib/auth/require-admin";

export const dynamic = "force-dynamic";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const admin = await requireAdminPage();
  return (
    <>
      <AdminNav email={admin.email} unread={0} />
      <div className="lg:pl-64"><div className="mx-auto max-w-5xl px-5 py-8 md:py-10">{children}</div></div>
    </>
  );
}
