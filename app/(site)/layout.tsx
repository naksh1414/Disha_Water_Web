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
  name: SITE.name,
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
