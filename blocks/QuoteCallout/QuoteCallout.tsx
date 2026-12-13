import type { QuoteCalloutProps } from "./schema";

export default function QuoteCallout({ quote, attribution }: QuoteCalloutProps) {
  return (
    <section className="motion-safe-fade-in rounded-organic bg-secondary/15 px-6 py-12 text-center shadow-soft sm:px-16 sm:py-16">
      <span aria-hidden="true" className="font-heading block text-6xl leading-none text-secondary sm:text-7xl">
        &ldquo;
      </span>
      <blockquote className="-mt-4 text-xl font-medium text-ink sm:text-2xl">{quote}</blockquote>
      {attribution && <p className="mt-4 text-sm font-medium uppercase tracking-wide text-secondary">{attribution}</p>}
    </section>
  );
}
