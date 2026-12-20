import { notFound } from "next/navigation";
import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { serviceFields } from "@/lib/admin/fields";
import { getOne } from "@/lib/content/store";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const row = await getOne<Record<string, unknown>>("services", (await params).id);
  if (!row) notFound();
  const { id, ...initial } = row;
  return (
    <>
      <PageTitle title="Edit service" />
      <ResourceForm kind="services" id={id} noun="service" backHref="/admin/services" fields={serviceFields} initial={initial} />
    </>
  );
}
