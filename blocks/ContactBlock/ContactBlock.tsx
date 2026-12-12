import type { ContactBlockProps } from "./schema";

export default function ContactBlock({ heading, address, hours, phone, email, mapNote }: ContactBlockProps) {
  return (
    <section className="grid gap-6 rounded-card border border-border bg-white/40 p-6 sm:grid-cols-2 sm:p-8">
      <div>
        <h2 className="text-2xl font-semibold text-ink">{heading}</h2>
        <dl className="mt-4 space-y-3 text-muted">
          {address && (
            <div>
              <dt className="font-medium text-ink">Address</dt>
              <dd className="whitespace-pre-line">{address}</dd>
            </div>
          )}
          {hours && (
            <div>
              <dt className="font-medium text-ink">Visiting hours</dt>
              <dd className="whitespace-pre-line">{hours}</dd>
            </div>
          )}
          {phone && (
            <div>
              <dt className="font-medium text-ink">Phone</dt>
              <dd>
                <a className="underline" href={`tel:${phone}`}>
                  {phone}
                </a>
              </dd>
            </div>
          )}
          {email && (
            <div>
              <dt className="font-medium text-ink">Email</dt>
              <dd>
                <a className="underline" href={`mailto:${email}`}>
                  {email}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
      <div
        role="img"
        aria-label={mapNote || "Map and directions"}
        className="flex min-h-[200px] items-center justify-center rounded-card border border-dashed border-border bg-surface p-6 text-center text-sm text-muted"
      >
        {mapNote || "Map / directions placeholder"}
      </div>
    </section>
  );
}
