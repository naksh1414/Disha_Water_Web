import Image from "next/image";

export default function PageHero({ title, subtitle, image, center = true }: { title: string; subtitle?: string; eyebrow?: string; image?: string; center?: boolean }) {
  return (
    <section className="relative">
      <div aria-hidden className="drift absolute inset-0 bg-[linear-gradient(115deg,rgba(244,250,246,0)_30%,rgba(225,243,230,0.6)_70%,rgba(214,235,243,0.7)_100%)] [mask-image:linear-gradient(to_bottom,black_45%,transparent)]" />
      <div className="relative grid items-center gap-10 px-5 pt-[70px] pb-[53px] mx-auto max-w-6xl md:pt-[106px] md:pb-[70px] lg:grid-cols-12">
        <div className={center ? "lg:col-span-12 text-center" : image ? "lg:col-span-7" : "lg:col-span-9"}>
          <h1 className="anim-rise text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl md:text-6xl leading-[1.04]">{title}</h1>
          {subtitle && <p style={{ "--d": "150ms" } as React.CSSProperties} className={`anim-rise max-w-[52ch] mt-5${center ? " mx-auto" : ""} text-lg leading-relaxed text-slate-600`}>{subtitle}</p>}
        </div>
        {image && !center && (
          <div className="relative hidden overflow-hidden rounded-xl lg:col-span-5 lg:block aspect-[4/3]">
            <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
