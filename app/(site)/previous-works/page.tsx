import type { Metadata } from "next";
import PreviousWorksView from "@/components/PreviousWorksView";
import { getProjects, getSettings, getTestimonials } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "STP, ETP & WTP Projects", alternates: { canonical: "/previous-works" }, description: "STP, ETP, WTP and water distribution projects for government departments, municipal bodies, schools, a hospital and corporate clients." };

export default async function Page() {
  const [projects, settings, testimonials] = await Promise.all([getProjects(), getSettings(), getTestimonials()]);
  return <PreviousWorksView projects={projects} stats={settings.worksStats} testimonials={testimonials} />;
}
