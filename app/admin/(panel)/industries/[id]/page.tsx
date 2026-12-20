import { notFound } from "next/navigation";
import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { industryFields } from "@/lib/admin/fields";
import { getOne } from "@/lib/content/store";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const row = await getOne<Record<string, unknown>>("industries", (await params).id);
  if (!row) notFound();
  const { id, ...initial } = row;
  return (
    <>
      <PageTitle title="Edit industry" />
      <ResourceForm kind="industries" id={id} noun="industry" backHref="/admin/industries" fields={industryFields} initial={initial} />
    </>
  );
}
