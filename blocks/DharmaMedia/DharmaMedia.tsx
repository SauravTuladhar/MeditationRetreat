import { renderMarkdownLite } from "@/lib/markdown";
import type { DharmaMediaProps } from "./schema";

export default function DharmaMedia({ heading, mediaUrl, mediaType, description }: DharmaMediaProps) {
  return (
    <section className="rounded-card border border-border bg-white/40 p-6 sm:p-8">
      {heading && <h2 className="text-xl font-semibold text-ink">{heading}</h2>}
      {mediaUrl ? (
        mediaType === "video" ? (
          <video controls className="mt-4 w-full rounded-card" src={mediaUrl}>
            Your browser does not support embedded video.
          </video>
        ) : (
          <audio controls className="mt-4 w-full" src={mediaUrl}>
            Your browser does not support embedded audio.
          </audio>
        )
      ) : (
        <p className="mt-4 text-sm text-muted">No media file has been added for this talk yet.</p>
      )}
      {description && <div className="prose-dharma mt-4 text-muted" dangerouslySetInnerHTML={{ __html: renderMarkdownLite(description) }} />}
    </section>
  );
}
