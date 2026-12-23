// REVIEW COPY: drafted from existing site wording only; owner or a lawyer to confirm before relying on it.
import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions", alternates: { canonical: "/terms-and-conditions" },
  description: "Terms for using the Disha Water Treatments Pvt Ltd website, requesting quotations and engaging our services.",
};

const sections: LegalSection[] = [
  { title: "About these terms", body: [`These terms apply to your use of this website, run by ${SITE.name}, ${SITE.address}. By using the site you agree to them. If you do not agree, please do not use it.`] },
  { title: "What the website is for", body: ["The website describes our sewage, effluent and water treatment services and past work, and lets you ask for a quotation. Content is general information. It is not a design, an offer or a guarantee of performance for your site."] },
  { title: "Quotations and enquiries", body: [
    "Sending an enquiry or quote request does not create a contract. A contract exists only when we both agree to written terms, such as an accepted quotation or work order.",
    ["A quotation depends on the details you give us, such as capacity, water or effluent analysis, site conditions and the outlet standard", "Prices, timelines and scope in a quotation are valid for the period stated in it", "Site assessments are charged separately unless we say otherwise in writing"],
  ] },
  { title: "Project terms", body: ["Payment terms, delivery schedules, warranties, operation and maintenance terms and any BOT, BOO or BOOT arrangement are set out in the agreement for each project. If this page and a signed agreement differ, the signed agreement applies."] },
  { title: "Plant performance", body: ["Treatment results depend on the quality and quantity of the water or effluent, correct operation and maintenance, and the standards that apply to your site. Figures on this website, such as capacities and project details, describe past work and are not a promise for future projects."] },
  { title: "Intellectual property", body: [`The text, images, logos and design of this website belong to ${SITE.name} or are used with permission. You may view and print pages for your own business use. You may not copy, republish or sell the content without our written permission.`] },
  { title: "Acceptable use", body: [
    "When using the site, you agree not to:",
    ["Send false, misleading or abusive messages through our forms", "Try to break into, overload or disrupt the website or its admin area", "Use automated tools to collect content or data from the site"],
  ] },
  { title: "Links and third parties", body: ["The site links to and embeds services such as YouTube and Google Maps. We do not control them and are not responsible for their content or policies."] },
  { title: "Limits of our responsibility", body: ["We take care to keep the website accurate and available, but we do not promise it will be error-free or always online. To the extent the law allows, we are not liable for loss from using the website or relying on its general information. Nothing here limits any right you have that cannot be limited by law."] },
  { title: "Privacy", body: [<>How we handle your information is explained in our <Link href="/privacy-policy" className="font-semibold text-brand-700 underline">Privacy Policy</Link>.</>] },
  { title: "Changes", body: ["We may change these terms or the website at any time. The date at the top shows the latest version. Continued use means you accept the changes."] },
  { title: "Governing law", body: ["These terms are governed by the laws of India. Courts at Noida, Uttar Pradesh have jurisdiction over any dispute, unless a signed project agreement says otherwise."] },
];

export default function Page() {
  return <LegalPage title="Terms & Conditions" intro="The terms for using this website and requesting a quotation from us." updated="23 December 2026" sections={sections} />;
}
