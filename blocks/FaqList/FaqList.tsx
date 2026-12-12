import type { FaqListProps } from "./schema";

export default function FaqList({ heading, items }: FaqListProps) {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{heading}</h2>
      <dl className="mt-6 divide-y divide-border rounded-card border border-border bg-white/40">
        {items.map((item, i) => (
          <div key={i} className="p-5">
            <dt className="font-medium text-ink">{item.question}</dt>
            <dd className="mt-2 text-muted">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
