import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { certificateFields, certificateDefaults } from "@/lib/admin/fields";

export default function New() {
  return (
    <>
      <PageTitle title="Add certificate" />
      <ResourceForm kind="certificates" noun="certificate" backHref="/admin/certificates" fields={certificateFields} initial={certificateDefaults} />
    </>
  );
}
