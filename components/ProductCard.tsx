import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { slug } from "@/lib/content/slug";
import type { Product } from "@/lib/content/schemas";

const MAX_CHIPS = 3;

export default function ProductCard({ product }: { product: Product }) {
  const extra = product.items.length - MAX_CHIPS;
  return (
    <Link href={`/products/${slug(product.category)}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-ink/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-50 via-white to-water-100">
        {product.image && <Image src={product.image} alt={product.category} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" className="object-contain p-6 mix-blend-multiply transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-2xl font-bold capitalize tracking-[-0.02em] text-balance">{product.category.toLowerCase()}</h2>
        <p className="mt-2 leading-relaxed text-slate-600 line-clamp-3">{product.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {product.items.slice(0, MAX_CHIPS).map((item) => <li key={item} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">{item}</li>)}
          {extra > 0 && <li className="rounded-full bg-water-50 px-3 py-1 text-xs font-semibold text-water-800">+{extra} more</li>}
        </ul>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-semibold text-brand-700">View details</span>
          <span aria-hidden className="grid size-10 place-items-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white"><ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" /></span>
        </div>
      </div>
    </Link>
  );
}
