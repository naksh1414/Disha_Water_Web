import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { getProducts } from "@/lib/content/store";
import type { Product } from "@/lib/content/schemas";
import { Reveal } from "@/components/Reveal";
import Button from "@/components/Button";
import { slug } from "@/lib/content/slug";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Products", description: "Our range of water and sewage treatment products: screens, lamella, carbon filters, membranes, softeners and more." };

const tones = ["bg-[#dcecf4]", "bg-[#cfe5ef]", "bg-[#bfdfec]", "bg-lav"];


function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="px-3 py-1.5 text-sm font-medium bg-white border rounded-full border-slate-200">{item}</li>
      ))}
    </ul>
  );
}

function Photo({ product, tone, className }: { product: Product; tone: string; className: string }) {
  return (
    <div className={`relative ${tone} ${className}`}>
      {product.image && <Image src={product.image} alt={product.category} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain p-6 mix-blend-multiply" />}
    </div>
  );
}

const Products = async () => {
  const productRange = await getProducts();
  const [featured, ...rest] = productRange;
  if (!featured) {
    return (
      <div>
        <PageHero title={"Our Product Range"} subtitle={`Our extensive product range covers all aspects of water and wastewater treatment systems engineered for high performance.`} />
        <section className="mx-auto max-w-6xl px-5 py-8 md:py-10"><p className="rounded-3xl border border-slate-200 bg-white p-8 text-slate-600">Our product list is being updated. Please contact us for details.</p></section>
      </div>
    );
  }
  return (
    <div>
      <PageHero title={"Our Product Range"} subtitle={`Our extensive product range covers all aspects of water and wastewater treatment systems engineered for high performance.`} />

      <nav aria-label="Products" className="sticky top-16 z-40 border-b border-slate-200 bg-chalk/95 backdrop-blur">
        <ul className="flex gap-2 px-5 py-3 mx-auto overflow-x-auto max-w-6xl">
          {productRange.map((p) => (
            <li key={p.category} className="shrink-0">
              <a href={`#${slug(p.category)}`} className="block px-4 py-2 text-sm font-semibold capitalize transition-colors bg-white border rounded-full border-slate-200 hover:border-brand-600 hover:text-brand-600">{p.category.toLowerCase()}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="px-5 mx-auto max-w-6xl py-8 md:py-10">
        <p className="max-w-2xl mb-10 text-lg text-slate-600">
          Explore our complete set of products, each engineered for efficiency, durability, and environmental compliance.
        </p>

        <Reveal>
        <article id={slug(featured.category)} className="grid overflow-hidden bg-white border scroll-mt-36 rounded-[2rem] border-slate-200 lg:grid-cols-2">
          <Photo product={featured} tone={tones[0]} className="min-h-72 lg:min-h-[26rem]" />
          <div className="flex flex-col justify-center p-8 md:p-12">
            <h2 className="text-3xl font-bold capitalize tracking-[-0.03em] md:text-4xl">{featured.category.toLowerCase()}</h2>
            <p className="mt-3 text-lg text-slate-600 text-justify">{featured.description}</p>
            <div className="mt-5"><Button href={`/products/${slug(featured.category)}`} variant="outline" icon={ArrowRight} iconPosition="right">Read more</Button></div>
            <div className="mt-6"><Chips items={featured.items} /></div>
          </div>
        </article>
        </Reveal>

        <div className="grid gap-4 mt-4 md:grid-cols-2 md:gap-5 md:mt-5">
          {rest.map((product, i) => (
            <Reveal key={product.category} delay={(i % 2) * 0.08} className="h-full">
            <article id={slug(product.category)} className="flex h-full flex-col overflow-hidden bg-white border scroll-mt-36 rounded-3xl border-slate-200">
              <Photo product={product} tone={tones[(i + 1) % tones.length]} className="h-64" />
              <div className="flex flex-col flex-1 p-7">
                <h2 className="text-2xl font-bold capitalize tracking-[-0.02em]">{product.category.toLowerCase()}</h2>
                <p className="mt-2 text-slate-600 text-justify">{product.description}</p>
                <div className="mt-4"><Button href={`/products/${slug(product.category)}`} variant="outline" size="sm" icon={ArrowRight} iconPosition="right">Read more</Button></div>
                <div className="mt-5"><Chips items={product.items} /></div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 mx-auto max-w-6xl py-8 md:py-10">
        <div className="flex flex-col gap-8 p-8 rounded-[2rem] bg-lav md:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">Need Help Choosing the Right Product?</h2>
            <p className="max-w-[48ch] mt-3 text-lg text-ink/75">Let our experts assist you in selecting the most suitable treatment system for your application.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button href="/quote" size="lg">Get Free Quote</Button>
            <Button href="/services" size="lg" variant="outline" icon={ArrowRight} iconPosition="right">View Services</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
