"use client";

import { useEffect, useState } from "react";

export interface LightboxImage {
  url: string;
  alt: string;
  caption?: string;
}

/**
 * Minimal, dependency-free lightbox. Keeps its own open/close state so a
 * crash here (e.g. a malformed image list) is contained to this one
 * client component and can't take down the server-rendered gallery grid
 * around it -- that grid keeps rendering even if this never mounts.
 */
export default function Lightbox({ images }: { images: LightboxImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (openIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openIndex, images.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, i) => (
          <button
            key={`${image.url}-${i}`}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="motion-safe-transition group overflow-hidden rounded-card border border-border focus-visible:outline"
            aria-label={`View larger image: ${image.alt || "gallery photo"}`}
          >
            <img src={image.url} alt={image.alt} loading="lazy" className="aspect-square w-full object-cover group-hover:opacity-90" />
          </button>
        ))}
      </div>

      {openIndex !== null && images[openIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setOpenIndex(null)}
        >
          <figure className="motion-safe-fade-in max-h-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img src={images[openIndex].url} alt={images[openIndex].alt} className="max-h-[80vh] w-full rounded-card object-contain" />
            {images[openIndex].caption && (
              <figcaption className="mt-2 text-center text-sm text-white">{images[openIndex].caption}</figcaption>
            )}
          </figure>
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-ink"
            aria-label="Close image viewer"
          >
            Close
          </button>
        </div>
      )}
    </>
  );
}
