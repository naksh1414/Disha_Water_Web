import { notFound } from "next/navigation";
import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { certificateFields } from "@/lib/admin/fields";
import { getOne } from "@/lib/content/store";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const row = await getOne<Record<string, unknown>>("certificates", (await params).id);
  if (!row) notFound();
  const { id, ...initial } = row;
  return (
    <>
      <PageTitle title="Edit certificate" />
      <ResourceForm kind="certificates" id={id} noun="certificate" backHref="/admin/certificates" fields={certificateFields} initial={initial} />
    </>
  );
}
