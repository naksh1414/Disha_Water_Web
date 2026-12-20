import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { industryFields, industryDefaults } from "@/lib/admin/fields";

export default function New() {
  return (
    <>
      <PageTitle title="Add industry" />
      <ResourceForm kind="industries" noun="industry" backHref="/admin/industries" fields={industryFields} initial={industryDefaults} />
    </>
  );
}
