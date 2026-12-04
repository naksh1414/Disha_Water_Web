import ResourceList from "@/components/admin/ResourceList";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import type { Project } from "@/lib/content/schemas";

export default async function List() {
  const rows = await listAll<Project>("projects");
  return (
    <>
      <PageTitle title="Previous works" text="Projects shown on the Previous Works page." action={{ href: "/admin/projects/new", label: "Add project" }} />
      <ResourceList basePath="/admin/projects" empty="Nothing here yet. Add the first project." rows={rows.map((r) => ({ id: r.id, title: r.title, subtitle: [r.location, r.status].filter(Boolean).join(" · "), image: r.image, published: r.published }))} />
    </>
  );
}
