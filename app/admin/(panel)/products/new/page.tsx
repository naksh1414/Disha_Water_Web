import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { productFields, productDefaults } from "@/lib/admin/fields";

export default function New() {
  return (
    <>
      <PageTitle title="Add product" />
      <ResourceForm kind="products" noun="product" backHref="/admin/products" fields={productFields} initial={productDefaults} />
    </>
  );
}
