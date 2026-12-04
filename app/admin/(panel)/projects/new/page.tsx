import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { projectFields, projectDefaults } from "@/lib/admin/fields";

export default function New() {
  return (
    <>
      <PageTitle title="Add project" />
      <ResourceForm kind="projects" noun="project" backHref="/admin/projects" fields={projectFields} initial={projectDefaults} />
    </>
  );
}
