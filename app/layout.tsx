import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} - Water Treatment & Purification Experts`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: ["water treatment", "sewage treatment", "water purifiers", "water management", "industrial water solutions"],
  openGraph: { title: SITE.name, description: SITE.description, type: "website", siteName: SITE.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${bricolage.variable}`}>
      <body className="font-sans text-ink bg-chalk antialiased">
        {children}
      </body>
    </html>
  );
}
