import type { Metadata } from "next";
import PreviousWorksView from "@/components/PreviousWorksView";

export const metadata: Metadata = { title: "Previous Works", description: "Portfolio of completed water and sewage treatment projects by Disha Water Treatments." };

export default function Page() { return <PreviousWorksView />; }
