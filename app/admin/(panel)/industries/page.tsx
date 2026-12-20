import ResourceList from "@/components/admin/ResourceList";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import type { Industry } from "@/lib/content/schemas";

export default async function List() {
  const rows = await listAll<Industry>("industries");
  return (
    <>
      <PageTitle title="Industries" text="Sectors shown on the Industries page." action={{ href: "/admin/industries/new", label: "Add sector" }} />
      <ResourceList basePath="/admin/industries" empty="Nothing here yet. Add the first sector." rows={rows.map((r) => ({ id: r.id, title: r.title, subtitle: r.text, image: r.image || undefined, published: r.published }))} />
    </>
  );
}
