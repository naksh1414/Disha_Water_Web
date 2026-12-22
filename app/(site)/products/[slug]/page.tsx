import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Button from "@/components/Button";
import CtaPanel from "@/components/CtaPanel";
import HtmlContent from "@/components/HtmlContent";
import { getProducts } from "@/lib/content/store";
import { slug } from "@/lib/content/slug";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

const find = async (s: string) => (await getProducts()).find((p) => slug(p.category) === s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find((await params).slug);
  return p ? { title: p.category, description: p.description.slice(0, 160) } : { title: "Product not found" };
}

export default async function ProductPage({ params }: Props) {
  const p = await find((await params).slug);
  if (!p) notFound();
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-8 md:pt-10">
        <Button href="/products" variant="outline" size="sm" icon={ArrowLeft}>All products</Button>
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div className="relative min-h-72 overflow-hidden rounded-l-[2rem] bg-[#dcecf4] lg:min-h-[28rem]">
            {p.image && <Image src={p.image} alt={p.category} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain p-8 mix-blend-multiply" />}
          </div>
          <div>
            <h1 className="text-4xl font-extrabold capitalize tracking-[-0.03em] md:text-5xl">{p.category.toLowerCase()}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 text-justify">{p.description}</p>
            {p.items.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.items.map((item) => <li key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium">{item}</li>)}
              </ul>
            )}
          </div>
        </div>
      </section>

      {(p.details ?? "").trim() && (
        <section aria-label="Product details" className="mx-auto max-w-4xl px-5 py-8 md:py-10">
          <HtmlContent html={p.details} className="text-lg" />
        </section>
      )}

      <div className="mt-8 flex justify-center items-center"><Button href="/quote" size="lg">Get a quote for this product</Button></div>
      <CtaPanel title="Need help choosing?" text="Tell us your requirement and our engineers will recommend the right system." />
    </>
  );
}
