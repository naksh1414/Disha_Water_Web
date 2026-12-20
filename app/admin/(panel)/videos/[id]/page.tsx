import { notFound } from "next/navigation";
import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { videoFields } from "@/lib/admin/fields";
import { getOne } from "@/lib/content/store";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const row = await getOne<Record<string, unknown>>("videos", (await params).id);
  if (!row) notFound();
  const { id, ...initial } = row;
  return (
    <>
      <PageTitle title="Edit video" />
      <ResourceForm kind="videos" id={id} noun="video" backHref="/admin/videos" fields={videoFields} initial={initial} />
    </>
  );
}
