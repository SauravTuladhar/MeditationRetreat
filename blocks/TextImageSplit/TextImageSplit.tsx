import { renderMarkdownLite } from "@/lib/markdown";
import type { TextImageSplitProps } from "./schema";

export default function TextImageSplit({ heading, body, image, imageAlt, imagePosition }: TextImageSplitProps) {
  const imageFirst = imagePosition === "left";
  return (
    <section className="grid gap-8 py-10 sm:grid-cols-2 sm:items-center">
      <div className={imageFirst ? "order-1" : "order-2"}>
        <div className="rounded-organic border-2 border-secondary/30 p-2">
          {image ? (
            <img src={image} alt={imageAlt || ""} loading="lazy" className="w-full rounded-organic object-cover" />
          ) : (
            <div className="aspect-[4/3] w-full rounded-organic bg-border" aria-hidden="true" />
          )}
        </div>
      </div>
      <div className={imageFirst ? "order-2" : "order-1"}>
        <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{heading}</h2>
        {body && (
          <div className="prose-dharma mt-4 text-muted" dangerouslySetInnerHTML={{ __html: renderMarkdownLite(body) }} />
        )}
      </div>
    </section>
  );
}
