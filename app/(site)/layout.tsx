import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ParallaxController from "@/components/ParallaxController";
import FlowBackground from "@/components/FlowBackground";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  image: `${SITE.url}/opengraph-image.jpg`,
  logo: `${SITE.url}/logo.png`,
  foundingDate: "2005",
  address: { "@type": "PostalAddress", streetAddress: "A 4/5, Sector 80, Phase II", addressLocality: "Noida", addressRegion: "Uttar Pradesh", postalCode: "201305", addressCountry: "IN" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "17:00" },
  ],
  areaServed: ["Uttar Pradesh", "Delhi", "Haryana", "Himachal Pradesh", "Uttarakhand"],
  telephone: SITE.phone[0],
  email: SITE.email,
  url: SITE.url,
  description: SITE.description,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-brand-700 focus:px-4 focus:py-3 focus:font-semibold focus:text-white">Skip to content</a>
      <FlowBackground />
      <ParallaxController />
      <Header />
      <main id="main">{children}</main>
      <Suspense fallback={<div aria-hidden className="min-h-64 bg-band" />}><Footer /></Suspense>
      <AnalyticsTracker />
    </>
  );
}
