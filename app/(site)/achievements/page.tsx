import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ExperienceGrid from "@/components/ExperienceGrid";
import { getCertificatesPage } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Achievements", description: "Experience and performance certificates issued to Disha Water Treatments by its clients." };

export default async function Page() {
  const first = await getCertificatesPage(null, 12);
  return (
    <>
      <PageHero title="Achievements" subtitle="Performance certificates from our clients for sewage and water treatment work we have delivered." />
      <ExperienceGrid initial={first} />
    </>
  );
}
