import Button from "./Button";

// Closing call-to-action used at the bottom of inner pages.
export default function CtaPanel({ title = "Planning a treatment plant or an upgrade?", text = "Share your flow, water analysis or tender document, and our team will discuss the scope with you.", quoteHref = "/quote", quoteLabel = "Request a Quote" }: { title?: string; text?: string; quoteHref?: string; quoteLabel?: string }) {
  return (
    <section className="section">
      <div className="flex flex-col gap-8 rounded-xl bg-water-100 p-8 md:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-4xl">{title}</h2>
          <p className="mt-3 max-w-[48ch] text-lg text-ink/75">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button href={quoteHref} size="lg">{quoteLabel}</Button>
          <Button href="/contact" size="lg" variant="outline">Contact Us</Button>
        </div>
      </div>
    </section>
  );
}
