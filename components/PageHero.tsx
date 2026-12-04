import Image from "next/image";

export default function PageHero({ title, subtitle, image }: { title: string; subtitle?: string; eyebrow?: string; image?: string }) {
  return (
    <section className="drift bg-[linear-gradient(115deg,#f7f9fc_35%,#eaf1fd_70%,#d6e9f8_100%)]">
      <div className="grid items-center gap-10 px-5 py-12 mx-auto max-w-6xl md:py-16 lg:grid-cols-12">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <h1 className="anim-rise text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl md:text-6xl leading-[1.04]">{title}</h1>
          {subtitle && <p style={{ "--d": "150ms" } as React.CSSProperties} className="anim-rise max-w-[52ch] mt-5 text-lg leading-relaxed text-slate-600">{subtitle}</p>}
        </div>
        {image && (
          <div className="relative hidden overflow-hidden rounded-3xl lg:col-span-5 lg:block aspect-[4/3]">
            <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
