import ResourceForm from "@/components/admin/ResourceForm";
import { PageTitle } from "@/components/admin/ui";
import { testimonialFields, testimonialDefaults } from "@/lib/admin/fields";

export default function New() {
  return (
    <>
      <PageTitle title="Add testimonial" />
      <ResourceForm kind="testimonials" noun="testimonial" backHref="/admin/testimonials" fields={testimonialFields} initial={testimonialDefaults} />
    </>
  );
}
