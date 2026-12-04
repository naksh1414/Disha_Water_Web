import Image from "next/image";
import Wave from "./Wave";

export default function PageHero({ title, subtitle, image }: { title: string; subtitle?: string; eyebrow?: string; image?: string }) {
  return (
    <section className="relative overflow-hidden text-white bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600">
      <div className="absolute rounded-full -top-24 -right-24 w-96 h-96 bg-accent-400/30 blur-3xl" aria-hidden />
      <div className="absolute w-80 h-80 rounded-full -bottom-24 left-1/4 bg-brand-400/20 blur-3xl" aria-hidden />
      <div className="relative grid items-center gap-10 px-4 pt-16 pb-24 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12 lg:pt-24 lg:pb-32">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">{title}</h1>
          {subtitle && <p className="max-w-2xl mt-5 text-lg leading-relaxed text-brand-100">{subtitle}</p>}
        </div>
        {image && (
          <div className="relative hidden overflow-hidden border rounded-3xl border-white/20 lg:col-span-5 lg:block aspect-[4/3] shadow-2xl shadow-black/30">
            <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
          </div>
        )}
      </div>
      <Wave className="absolute bottom-0 text-[#f3f8ff]" />
    </section>
  );
}
