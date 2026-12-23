// REVIEW COPY: drafted from how this site actually works; owner or a lawyer to confirm before relying on it.
import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy", alternates: { canonical: "/privacy-policy" },
  description: "How Disha Water Treatments Pvt Ltd collects, uses and protects the information you share through this website.",
};

const sections: LegalSection[] = [
  { title: "Who we are", body: [`This website is run by ${SITE.name}, ${SITE.address}. In this policy, "we", "us" and "our" mean ${SITE.name}.`] },
  { title: "What we collect", body: [
    "When you send an enquiry or request a quote, we collect what you type into the form:",
    ["Your name, email address and phone number", "Your company name, if you give it", "The service you are interested in", "Your message"],
    "When you visit, we count page views to see which pages are useful. This record holds the page address and a daily code made from your IP address and browser details. The code cannot be turned back into your IP address, and we do not store the IP address with it. We do not use advertising or cross-site tracking. If your browser sends a Do Not Track signal, we do not count your visit.",
  ] },
  { title: "How we use it", body: [
    ["To reply to your enquiry and prepare a quotation", "To contact you about the project you asked about", "To keep the website secure and to understand which pages are used", "To meet legal and tender record-keeping duties"],
    "We do not sell your information, and we do not send marketing emails unless you ask for them.",
  ] },
  { title: "Cookies", body: ["Visitors do not receive tracking or advertising cookies from us. A sign-in cookie is set only for site administrators, to keep them signed in. Videos from YouTube load only after you press play, using YouTube's privacy-enhanced mode; YouTube may then set its own cookies under its own policy."] },
  { title: "Who else handles your data", body: [
    "We use trusted providers to run the site. They process data only to provide their service:",
    ["Hosting and delivery of the website", "Database storage for enquiries and site content", "File storage for uploaded images and documents", "Email delivery, so your enquiry reaches us"],
    "Links to Google Maps and YouTube take you to those services, which have their own privacy policies. We may share information when the law requires it.",
  ] },
  { title: "How long we keep it", body: ["We keep enquiries for as long as needed to respond and to keep a record of the work discussed, then delete or anonymise them. Ask us if you want yours removed sooner."] },
  { title: "Security", body: ["We use secure connections (HTTPS), restrict admin access to a password-protected panel, and limit repeated sign-in attempts. No method of sending data over the internet is completely secure, so we cannot promise absolute security."] },
  { title: "Your choices", body: [
    "You may ask us to:",
    ["Tell you what information we hold about you", "Correct information that is wrong", "Delete your information", "Stop contacting you"],
    "Contact us using the details below. We reply within a reasonable time.",
  ] },
  { title: "Children", body: ["This website is for businesses, institutions and government bodies. It is not meant for children, and we do not knowingly collect their information."] },
  { title: "Changes to this policy", body: ["We may update this policy. The date at the top shows when it last changed. Continued use of the site means you accept the updated policy."] },
];

export default function Page() {
  return <LegalPage title="Privacy Policy" intro="What we collect through this website, why, and the choices you have." updated="23 December 2026" sections={sections} />;
}
