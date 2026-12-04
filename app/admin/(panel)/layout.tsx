import AdminNav from "@/components/admin/AdminNav";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { countUnread } from "@/lib/enquiries/repo";

export const dynamic = "force-dynamic";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const admin = await requireAdminPage();
  return (
    <>
      <AdminNav email={admin.email} unread={await countUnread()} />
      <div className="lg:pl-64"><div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">{children}</div></div>
    </>
  );
}
