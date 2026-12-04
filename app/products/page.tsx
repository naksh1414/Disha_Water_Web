import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";

export const metadata: Metadata = { title: "Products", description: "Our range of water and sewage treatment products: screens, lamella, carbon filters, membranes, softeners and more." };

const productRange = [
  {
    category: "BAR SCREEN",
    description:
      "Screens designed to filter out large solids from raw wastewater at the initial treatment stage.",
    image: "/images/Speco-Wastemaster-Screw-Screen.webp",
    items: ["Step Screen", "Hole Screen", "Screw Screen"],
  },
  {
    category: "CLARIFIERS",
    description:
      "Used for sedimentation of solids, separating them from water by gravity in water treatment processes.",
    image: "/images/Lamella.webp",
    items: [
      "Clarifloculator",
      "Lamella",
      "Reactivator",
      "High rate Solid Contact",
      "Precipitators",
      "Multidirectional Flow Clarifier",
    ],
  },
  {
    category: "FILTERS",
    description:
      "Various filters for removing fine particles, turbidity, and organic contaminants from water.",
    image: "/images/different-carbon-filters.webp",
    items: [
      "Gravity",
      "Pressure Sand",
      "Upflow",
      "Activated Carbon",
      "Continuous cleaning filter",
      "Monovalve",
      "Auto Valveless Gravity Filter",
    ],
  },
  {
    category: "MEMBRANE SEPARATION SYSTEMS",
    description:
      "Advanced membrane technologies for fine filtration and purification of water.",
    image: "/images/membrane.webp",
    items: ["Micron", "Ultra filtration", "Reverse Osmosis"],
  },
  {
    category: "DESALINATION SYSTEMS",
    description:
      "Systems designed to remove salt and other minerals from brackish and sea water.",
    image: "/images/distillation.webp",
    items: ["Brackish & Sea Water"],
  },
  {
    category: "WATER SOFTENERS",
    description:
      "Treat hard water by removing calcium and magnesium using chemical and ion exchange methods.",
    image: "/images/softner.webp",
    items: ["Cold Lime", "Hot Lime/ Soda", "Base Exchanger"],
  },
  {
    category: "DEIONISERS",
    description:
      "Used to remove ionic impurities from water through ion exchange for ultra-pure applications.",
    image: "/images/deionizer.webp",
    items: [
      "Down Flow",
      "Up Flow",
      "Counter flow",
      "Split flow",
      "Two Bed",
      "Three Bed",
      "Four Bed",
      "Mixed Bed",
    ],
  },
];

const tones = ["bg-[#e1eafa]", "bg-[#d9f2f5]", "bg-[#fff1bf]", "bg-lav"];
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

type Product = (typeof productRange)[number];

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
      <Image src={product.image} alt={product.category} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain p-6 mix-blend-multiply" />
    </div>
  );
}

const Products = () => {
  const [featured, ...rest] = productRange;
  return (
    <div>
      <PageHero title={"Our Product Range"} subtitle={`Our extensive product range covers all aspects of water and wastewater treatment systems engineered for high performance.`} />

      <nav aria-label="Products" className="sticky top-[68px] z-40 border-b border-slate-200 bg-chalk/95 backdrop-blur">
        <ul className="flex gap-2 px-5 py-3 mx-auto overflow-x-auto max-w-6xl">
          {productRange.map((p) => (
            <li key={p.category} className="shrink-0">
              <a href={`#${slug(p.category)}`} className="block px-4 py-2 text-sm font-semibold capitalize transition-colors bg-white border rounded-full border-slate-200 hover:border-brand-600 hover:text-brand-600">{p.category.toLowerCase()}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="px-5 mx-auto max-w-6xl py-12 md:py-16">
        <p className="max-w-2xl mb-10 text-lg text-slate-600">
          Explore our complete set of products, each engineered for efficiency, durability, and environmental compliance.
        </p>

        <article id={slug(featured.category)} className="grid overflow-hidden bg-white border scroll-mt-36 rounded-[2rem] border-slate-200 lg:grid-cols-2">
          <Photo product={featured} tone={tones[0]} className="min-h-72 lg:min-h-[26rem]" />
          <div className="flex flex-col justify-center p-8 md:p-12">
            <h2 className="text-3xl font-bold capitalize tracking-[-0.03em] md:text-4xl">{featured.category.toLowerCase()}</h2>
            <p className="mt-3 text-lg text-slate-600">{featured.description}</p>
            <div className="mt-6"><Chips items={featured.items} /></div>
          </div>
        </article>

        <div className="grid gap-4 mt-4 md:grid-cols-2 md:gap-5 md:mt-5">
          {rest.map((product, i) => (
            <article key={product.category} id={slug(product.category)} className="flex flex-col overflow-hidden bg-white border scroll-mt-36 rounded-3xl border-slate-200">
              <Photo product={product} tone={tones[(i + 1) % tones.length]} className="h-64" />
              <div className="flex flex-col flex-1 p-7">
                <h2 className="text-2xl font-bold capitalize tracking-[-0.02em]">{product.category.toLowerCase()}</h2>
                <p className="mt-2 text-slate-600">{product.description}</p>
                <div className="mt-5"><Chips items={product.items} /></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 mx-auto max-w-6xl py-12 md:py-16">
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
