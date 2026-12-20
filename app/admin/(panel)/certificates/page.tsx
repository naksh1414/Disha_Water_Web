import ResourceList from "@/components/admin/ResourceList";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import type { Certificate } from "@/lib/content/schemas";

export default async function List() {
  const rows = await listAll<Certificate>("certificates");
  return (
    <>
      <PageTitle title="Certificates" text="Experience certificates shown in the home page carousel and on the Previous Works page." action={{ href: "/admin/certificates/new", label: "Add certificate" }} />
      <ResourceList basePath="/admin/certificates" empty="Nothing here yet. Add the first certificate." rows={rows.map((r) => ({ id: r.id, title: r.title, subtitle: r.client, image: r.image || undefined, published: r.published }))} />
    </>
  );
}
