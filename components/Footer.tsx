import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import Button from "@/components/Button";
import { NAV_GROUPS, NAV_LAST, NAV_LINKS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { getSettings, getSolutions } from "@/lib/content/store";
import { slug } from "@/lib/content/slug";

const services = [{ name: "Plant Design & Engineering", href: "/services#engineering-design" }, { name: "Supply & Construction", href: "/services#supply-construction" }, { name: "O&M and 24/7 Support", href: "/services#operation-support" }, { name: "Audits & Consultancy", href: "/services#projects-studies-consultancy" }];
// Same groups as the header menu; Industries and Products go under Leadership, and Solutions is built from the admin-managed list.
const groups = NAV_GROUPS.map((g) => (g.name === "Leadership" ? { ...g, items: [...[...NAV_LINKS, ...NAV_LAST].filter((l) => l.href !== "/solutions"), ...g.items] } : g));
// The footer lists only the first few solutions; the rest are one click away on the Solutions page.
const FOOTER_SOLUTIONS = 6;

export default async function Footer() {
  const [settings, solutions] = await Promise.all([getSettings(), getSolutions()]);
  const columns = [{ name: "Solutions", items: [{ name: "All Solutions", href: "/solutions" }, ...solutions.slice(0, FOOTER_SOLUTIONS).map((x) => ({ name: x.title, href: `/solutions/${slug(x.title)}` })), ...(solutions.length > FOOTER_SOLUTIONS ? [{ name: `View all ${solutions.length} solutions →`, href: "/solutions" }] : [])] }, ...groups];
  const contacts = [
    { icon: Phone, label: "Call us", text: settings.phones[0], href: `tel:${settings.phones[0].replace(/\s/g, "")}`, external: false },
    { icon: Mail, label: "Email us", text: settings.email, href: `mailto:${settings.email}`, external: false },
    { icon: MapPin, label: "Visit us", text: settings.address, href: settings.mapLink || undefined, external: true },
  ];
  const cols = [...columns, { name: "Our Services", items: services }];
  return (
    <footer className="mt-10 bg-band text-white">
      <div aria-hidden className="drift h-1 bg-gradient-to-r from-sun via-aqua to-brand-300" />
      <div className="px-5 pt-14 pb-8 mx-auto max-w-6xl md:pt-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/logo-droplet-v5.png" alt="" width={79} height={82} className="h-16 w-auto brightness-0 invert" />
              <span aria-label={SITE.name} className="flex flex-col font-heading text-2xl font-extrabold leading-[1.1] tracking-tight">
                <span aria-hidden>Disha Water</span>
                <span aria-hidden>Treatments Pvt Ltd</span>
              </span>
            </Link>
            <p className="mt-5 max-w-[30ch] font-heading text-2xl font-bold leading-snug tracking-[-0.02em] text-balance md:text-3xl">Treatment plants for cities, institutions and industry.</p>
          </div>
          <Button href="/quote" size="lg" variant="light" className="self-start md:self-auto">Request a Quote</Button>
        </div>

        <ul className="grid gap-3 mt-10 sm:grid-cols-3 md:gap-4">
          {contacts.map(({ icon: Icon, label, text, href, external }) => {
            const body = (
              <>
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-md bg-white/15 text-sun"><Icon className="size-5" /></span>
                <span className="min-w-0"><span className="block text-xs font-semibold tracking-wide uppercase text-sun">{label}</span><span className="block break-words text-white">{text}</span>{external && href && <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-sun">Get directions<ArrowUpRight aria-hidden className="size-4" /></span>}</span>
              </>
            );
            const box = "flex h-full items-center gap-4 rounded-lg border border-white/15 bg-white/10 p-4";
            return <li key={label}>{href ? <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${box} transition-colors hover:bg-white/20`}>{body}</a> : <p className={box}>{body}</p>}</li>;
          })}
        </ul>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 mt-12 md:grid-cols-4 md:gap-x-8">
          {cols.map((g) => (
            <nav key={g.name} aria-label={g.name} className="grid content-start gap-3">
              <p className="text-sm font-bold tracking-wide uppercase text-sun">{g.name}</p>
              {g.items.map((i) => i.href
                ? <Link key={i.href + i.name} href={i.href} className="w-fit text-white/75 transition-colors hover:text-white">{i.name}</Link>
                : <p key={i.name} className="text-white/75">{i.name}</p>)}
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6 mt-12 text-sm text-center border-t border-white/15 text-white/65">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <Link href="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
          <Link href="/terms-and-conditions" className="transition-colors hover:text-white">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
