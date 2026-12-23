import ResourceList from "@/components/admin/ResourceList";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import type { Service } from "@/lib/content/schemas";

export default async function List() {
  const rows = await listAll<Service>("services");
  return (
    <>
      <PageTitle title="Services" text="Core services (grouped) and additional services shown on the Services page." action={{ href: "/admin/services/new", label: "Add service" }} />
      <ResourceList basePath="/admin/services" empty="Nothing here yet. Add the first service." thumbs={false} rows={rows.map((r) => ({ id: r.id, title: r.title, subtitle: r.section === "core" ? r.group : "Additional service", published: r.published }))} />
    </>
  );
}
