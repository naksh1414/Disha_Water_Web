import ResourceList from "@/components/admin/ResourceList";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import type { Testimonial } from "@/lib/content/schemas";

export default async function List() {
  const rows = await listAll<Testimonial>("testimonials");
  return (
    <>
      <PageTitle title="Testimonials" text="Client quotes shown on the Previous Works page. The section stays hidden until you add one." action={{ href: "/admin/testimonials/new", label: "Add testimonial" }} />
      <ResourceList basePath="/admin/testimonials" empty="Nothing here yet. Add the first testimonial." rows={rows.map((r) => ({ id: r.id, title: r.name, subtitle: r.role, image: undefined, published: r.published }))} />
    </>
  );
}
