import { renderMarkdownLite } from "@/lib/markdown";
import type { GuruSpotlightProps } from "./schema";

export default function GuruSpotlight({ name, title, photo, bio, quote }: GuruSpotlightProps) {
  return (
    <section className="grid gap-6 rounded-card border border-border bg-white/40 p-6 py-8 sm:grid-cols-[200px_1fr] sm:p-8">
      <div className="mx-auto sm:mx-0">
        {photo ? (
          <img
            src={photo}
            alt={`Portrait of ${name}`}
            loading="lazy"
            className="h-40 w-40 rounded-organic object-cover sm:h-48 sm:w-48"
          />
        ) : (
          <div className="h-40 w-40 rounded-organic bg-border sm:h-48 sm:w-48" aria-hidden="true" />
        )}
      </div>
      <div>
        <h2 className="text-2xl font-semibold text-ink">{name}</h2>
        {title && <p className="text-sm font-medium uppercase tracking-wide text-secondary">{title}</p>}
        {quote && (
          <blockquote className="relative mt-3 border-l-4 border-primary pl-4 italic text-muted">
            <span aria-hidden="true" className="font-heading absolute -left-1 -top-3 text-3xl not-italic text-primary/40">
              &ldquo;
            </span>
            {quote}
          </blockquote>
        )}
        {bio && <div className="prose-dharma mt-4 text-muted" dangerouslySetInnerHTML={{ __html: renderMarkdownLite(bio) }} />}
      </div>
    </section>
  );
}
