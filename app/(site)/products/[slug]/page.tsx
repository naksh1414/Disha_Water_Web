import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import Button from "@/components/Button";
import CtaPanel from "@/components/CtaPanel";
import HtmlContent from "@/components/HtmlContent";
import ProductCard from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getProducts } from "@/lib/content/store";
import { slug } from "@/lib/content/slug";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

const find = async (s: string) => (await getProducts()).find((p) => slug(p.category) === s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find((await params).slug);
  if (!p) return { title: "Product not found" };
  const name = p.category.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/s$/, "");
  const description = p.description.length > 160 ? `${p.description.slice(0, 157).replace(/\s+\S*$/, "")}...` : p.description;
  return { title: `${name} Supplier in Noida`, description, alternates: { canonical: `/products/${slug(p.category)}` } };
}

export default async function ProductPage({ params }: Props) {
  const p = await find((await params).slug);
  if (!p) notFound();
  const others = (await getProducts()).filter((x) => x.category !== p.category).slice(0, 3);
  const quote = `/quote?solution=${encodeURIComponent(p.category)}`;
  return (
    <>
      <JsonLd data={breadcrumbs([["Products", "/products"], [p.category, `/products/${slug(p.category)}`]])} />
      <section className="section pt-6 md:pt-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-sm font-medium text-slate-600">
          <Link href="/products" className="hover:text-brand-700 hover:underline">Products</Link>
          <ChevronRight aria-hidden className="size-4" />
          <span aria-current="page" className="capitalize text-ink">{p.category.toLowerCase()}</span>
        </nav>
        <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm lg:grid-cols-2">
          <div className="relative min-h-72 bg-gradient-to-br from-brand-50 via-white to-water-100 lg:min-h-[28rem]">
            {p.image && <Image src={p.image} alt={p.category} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain p-8 mix-blend-multiply" />}
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-brand-600"><span aria-hidden className="h-0.5 w-8 bg-brand-600" />Product</p>
            <h1 className="mt-3 text-4xl font-extrabold capitalize leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">{p.category.toLowerCase()}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{p.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={quote} size="lg">Get a quotation</Button>
              <Button href="/contact" size="lg" variant="outline" className="!border-brand-600 !text-brand-600 hover:!bg-brand-50">Talk to our team</Button>
            </div>
          </div>
        </div>
      </section>

      {(p.details ?? "").trim() && (
        <section aria-label="Product details" className="section">
          <div className="rounded-xl border border-slate-200 bg-white/80 p-8 backdrop-blur-sm md:p-12">
            <HtmlContent html={p.details} className="text-lg" />
          </div>
        </section>
      )}

      {p.items.length > 0 && (
        <section aria-labelledby="types-heading" className="section">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 id="types-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Types available</h2>
            <p className="mt-3 text-lg text-ink/75">The right type depends on flow, water quality and the space available at your site.</p>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {p.items.map((item, i) => (
              <li key={item}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <div className="flex h-full items-center gap-3 rounded-lg border border-slate-200 bg-white/80 p-5 font-semibold backdrop-blur-sm">
                    <CheckCircle2 aria-hidden className={`size-6 shrink-0 ${i % 2 ? "text-water-600" : "text-brand-600"}`} />{item}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      {others.length > 0 && (
        <section aria-labelledby="other-heading" className="section">
          <h2 id="other-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl text-center">Other products</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {others.map((x, i) => <li key={x.category}><Reveal delay={i * 0.06} className="h-full"><ProductCard product={x} /></Reveal></li>)}
          </ul>
        </section>
      )}

      <CtaPanel title={`Need ${p.category.toLowerCase()}?`} text="Share your flow rate and water analysis, and we will recommend a suitable type and size." quoteHref={quote} quoteLabel="Get a quotation" />
    </>
  );
}
