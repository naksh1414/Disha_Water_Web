import ResourceList from "@/components/admin/ResourceList";
import { PageTitle } from "@/components/admin/ui";
import { listAll } from "@/lib/content/store";
import type { Product } from "@/lib/content/schemas";

export default async function List() {
  const rows = await listAll<Product>("products");
  return (
    <>
      <PageTitle title="Products" text="Add, edit and hide the products shown on the Products page." action={{ href: "/admin/products/new", label: "Add product" }} />
      <ResourceList basePath="/admin/products" empty="Nothing here yet. Add the first product." rows={rows.map((r) => ({ id: r.id, title: r.category, subtitle: (r.items as string[]).length + " variants", image: r.image, published: r.published }))} />
    </>
  );
}
