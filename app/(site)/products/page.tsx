import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { getProducts } from "@/lib/content/store";
import ProductCard from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import Button from "@/components/Button";
import { slug } from "@/lib/content/slug";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Products", description: "Our range of water and sewage treatment products: screens, lamella, carbon filters, membranes, softeners and more." };

const SUBTITLE = "Our extensive product range covers all aspects of water and wastewater treatment systems engineered for high performance.";

const Products = async () => {
  const productRange = await getProducts();
  return (
    <div>
      <PageHero title="Our Product Range" subtitle={SUBTITLE} />

      {productRange.length === 0 ? (
        <section className="section"><p className="rounded-xl border border-slate-200 bg-white/80 p-8 text-slate-600">Our product list is being updated. Please contact us for details.</p></section>
      ) : (
        <section className="section">
          <nav aria-label="Products" className="mb-10">
            <ul className="flex flex-wrap justify-center gap-2">
              {productRange.map((p) => (
                <li key={p.category}>
                  <a href={`#${slug(p.category)}`} className="block rounded-full border border-brand-600/30 px-4 py-2 text-sm font-semibold capitalize text-brand-700 transition-colors hover:bg-brand-600 hover:text-white">{p.category.toLowerCase()}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {productRange.map((product, i) => (
              <li key={product.category} id={slug(product.category)} className="scroll-mt-28">
                <Reveal delay={(i % 3) * 0.06} className="h-full"><ProductCard product={product} /></Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section">
        <div className="flex flex-col gap-8 p-8 rounded-xl bg-lav md:p-12 lg:flex-row lg:items-center lg:justify-between">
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
