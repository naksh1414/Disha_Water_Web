import GalleryManager from "@/components/admin/GalleryManager";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import type { GalleryPhoto } from "@/lib/content/schemas";

export default async function Page() {
  const rows = await listAll<GalleryPhoto>("gallery");
  return (
    <>
      <PageTitle title="Photo gallery" text='Photos shown in "From Our Sites" on the home page. Add several at once; new photos go to the end.' />
      <GalleryManager initial={rows} />
    </>
  );
}
