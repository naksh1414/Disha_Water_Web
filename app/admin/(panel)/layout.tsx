import AdminNav from "@/components/admin/AdminNav";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { countUnread } from "@/lib/enquiries/repo";

export const dynamic = "force-dynamic";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const admin = await requireAdminPage();
  return (
    <>
      <AdminNav email={admin.email} unread={await countUnread()} />
      <div className="lg:pl-72"><div className="mx-auto max-w-[1800px] px-3 py-6 md:px-4 md:py-7">{children}</div></div>
    </>
  );
}
