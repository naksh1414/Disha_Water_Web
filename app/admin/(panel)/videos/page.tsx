import ResourceList from "@/components/admin/ResourceList";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import { youtubeId, type Video } from "@/lib/content/schemas";

export default async function List() {
  const rows = await listAll<Video>("videos");
  return (
    <>
      <PageTitle title="Videos" text="Videos of ongoing work, uploaded files or YouTube links,, shown on the home page and the Videos page." action={{ href: "/admin/videos/new", label: "Add video" }} />
      <ResourceList basePath="/admin/videos" empty="Nothing here yet. Add the first video." rows={rows.map((r) => ({ id: r.id, title: r.title, subtitle: r.detail || r.url, image: youtubeId(r.url) ? `https://i.ytimg.com/vi/${youtubeId(r.url)}/mqdefault.jpg` : undefined, published: r.published }))} />
    </>
  );
}
