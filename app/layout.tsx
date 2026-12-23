import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `STP, ETP & WTP Contractor in Noida | ${SITE.short}`, template: `%s | ${SITE.short}` },
  description: SITE.description,
  keywords: ["sewage treatment plant", "effluent treatment plant", "water treatment plant", "STP contractor", "ETP for industry", "O&M contract", "Noida"],
  openGraph: { type: "website", siteName: SITE.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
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
