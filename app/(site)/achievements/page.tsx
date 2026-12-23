import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ExperienceGrid from "@/components/ExperienceGrid";
import { getCertificatesPage } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "STP & ETP Experience Certificates", alternates: { canonical: "/achievements" }, description: "View experience and performance certificates for STP, ETP and other projects in Himachal Pradesh, Delhi and Uttarakhand." };

export default async function Page() {
  const first = await getCertificatesPage(null, 12);
  return (
    <>
      <PageHero title="Experience certificates" subtitle="Experience and performance certificates issued by our clients. Open any item to view the scan." />
      <ExperienceGrid initial={first} />
    </>
  );
}
