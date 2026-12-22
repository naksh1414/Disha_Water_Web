import { notFound } from "next/navigation";
import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { solutionFields } from "@/lib/admin/fields";
import { getOne } from "@/lib/content/store";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const row = await getOne<Record<string, unknown>>("solutions", (await params).id);
  if (!row) notFound();
  const { id, ...initial } = row;
  return (
    <>
      <PageTitle title="Edit solution" />
      <ResourceForm kind="solutions" id={id} noun="solution" backHref="/admin/solutions" fields={solutionFields} initial={initial} />
    </>
  );
}
