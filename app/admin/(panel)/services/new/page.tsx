import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { serviceFields, serviceDefaults } from "@/lib/admin/fields";

export default function New() {
  return (
    <>
      <PageTitle title="Add service" />
      <ResourceForm kind="services" noun="service" backHref="/admin/services" fields={serviceFields} initial={serviceDefaults} />
    </>
  );
}
