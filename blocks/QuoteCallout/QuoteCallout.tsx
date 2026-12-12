import type { QuoteCalloutProps } from "./schema";

export default function QuoteCallout({ quote, attribution }: QuoteCalloutProps) {
  return (
    <section className="motion-safe-fade-in rounded-card bg-secondary/15 px-6 py-10 text-center sm:px-12">
      <blockquote className="text-xl font-medium text-ink sm:text-2xl">&ldquo;{quote}&rdquo;</blockquote>
      {attribution && <p className="mt-4 text-sm font-medium uppercase tracking-wide text-secondary">{attribution}</p>}
    </section>
  );
}
