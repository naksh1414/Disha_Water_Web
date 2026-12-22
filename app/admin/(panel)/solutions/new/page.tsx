import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { solutionFields, solutionDefaults } from "@/lib/admin/fields";

export default function New() {
  return (
    <>
      <PageTitle title="Add solution" />
      <ResourceForm kind="solutions" noun="solution" backHref="/admin/solutions" fields={solutionFields} initial={solutionDefaults} />
    </>
  );
}
