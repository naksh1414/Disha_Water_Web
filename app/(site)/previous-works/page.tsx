import type { Metadata } from "next";
import PreviousWorksView from "@/components/PreviousWorksView";
import { getProjects, getSettings, getTestimonials } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Previous Works", description: "Portfolio of completed water and sewage treatment projects by Disha Water Treatments." };

export default async function Page() {
  const [projects, settings, testimonials] = await Promise.all([getProjects(), getSettings(), getTestimonials()]);
  return <PreviousWorksView projects={projects} stats={settings.worksStats} testimonials={testimonials} />;
}
