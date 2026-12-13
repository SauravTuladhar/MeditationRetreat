"use client";

import { useEffect, useState } from "react";
import type { GalleryAlbum, GalleryImage } from "@/lib/types";
import { buttonSecondaryClass } from "./formStyles";

export default function GalleryPickerModal({ onSelect, onClose }: { onSelect: (url: string) => void; onClose: () => void }) {
  const [albums, setAlbums] = useState<GalleryAlbum[] | null>(null);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetch("/api/admin/gallery/albums"), fetch("/api/admin/gallery/images")])
      .then(async ([albumsRes, imagesRes]) => {
        const albumsData = await albumsRes.json();
        const imagesData = await imagesRes.json();
        if (!albumsRes.ok) throw new Error(albumsData.error || "Failed to load albums.");
        if (!imagesRes.ok) throw new Error(imagesData.error || "Failed to load photos.");
        setAlbums((albumsData as GalleryAlbum[]).sort((a, b) => a.order - b.order));
        setImages(imagesData as GalleryImage[]);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load the gallery."));
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="Choose from gallery">
      <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border bg-surface p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Choose from gallery</h2>
          <button type="button" onClick={onClose} className={buttonSecondaryClass}>
            Close
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {!albums ? (
          <p className="mt-6 text-muted">Loading…</p>
        ) : albums.length === 0 ? (
          <p className="mt-6 text-muted">No photos yet — upload some from Media / Gallery first.</p>
        ) : (
          <div className="mt-4 space-y-6">
            {albums.map((album) => {
              const albumImages = images.filter((img) => img.albumId === album.id);
              if (albumImages.length === 0) return null;
              return (
                <section key={album.id}>
                  <h3 className="text-sm font-semibold text-ink">{album.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {albumImages.map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => onSelect(img.url)}
                        className="motion-safe-transition overflow-hidden rounded-card border border-border hover:border-primary"
                        aria-label={img.alt || "Choose this photo"}
                      >
                        <img src={img.url} alt={img.alt} className="h-24 w-24 object-cover" />
                      </button>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
