import ResourceList from "@/components/admin/ResourceList";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import type { Solution } from "@/lib/content/schemas";

export default async function List() {
  const rows = await listAll<Solution>("solutions");
  return (
    <>
      <PageTitle title="Solutions" text="Treatment solutions shown on the Solutions page and in the menu." action={{ href: "/admin/solutions/new", label: "Add solution" }} />
      <ResourceList basePath="/admin/solutions" empty="Nothing here yet. Add the first solution." rows={rows.map((r) => ({ id: r.id, title: r.title, subtitle: r.short, image: r.image || undefined, published: r.published }))} />
    </>
  );
}
