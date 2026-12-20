import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { videoFields, videoDefaults } from "@/lib/admin/fields";

export default function New() {
  return (
    <>
      <PageTitle title="Add video" />
      <ResourceForm kind="videos" noun="video" backHref="/admin/videos" fields={videoFields} initial={videoDefaults} />
    </>
  );
}
