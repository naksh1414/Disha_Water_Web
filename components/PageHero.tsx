import Image from "next/image";

export default function PageHero({ title, subtitle, image }: { title: string; subtitle?: string; eyebrow?: string; image?: string }) {
  return (
    <section className="border-b border-zinc-200 bg-white">
      <div className="grid items-end gap-10 px-4 pt-16 pb-14 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12 lg:pt-24 lg:pb-16">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.05]">{title}</h1>
          {subtitle && <p className="max-w-2xl mt-6 text-lg leading-relaxed text-zinc-600">{subtitle}</p>}
        </div>
        {image && (
          <div className="relative hidden overflow-hidden rounded-2xl lg:col-span-5 lg:block aspect-[4/3]">
            <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
