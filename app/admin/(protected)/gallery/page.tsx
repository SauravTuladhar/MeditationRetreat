"use client";

import { useEffect, useState } from "react";
import type { GalleryAlbum, GalleryImage } from "@/lib/types";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { inputClass, buttonPrimaryClass, buttonDangerClass, buttonSecondaryClass } from "@/components/admin/formStyles";

export default function AdminGalleryPage() {
  const [albums, setAlbums] = useState<GalleryAlbum[] | null>(null);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [newAlbumName, setNewAlbumName] = useState("");
  const [pendingUpload, setPendingUpload] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const [albumsRes, imagesRes] = await Promise.all([fetch("/api/admin/gallery/albums"), fetch("/api/admin/gallery/images")]);
      const albumsData = await albumsRes.json();
      const imagesData = await imagesRes.json();
      if (!albumsRes.ok) throw new Error(albumsData.error || "Failed to load albums.");
      if (!imagesRes.ok) throw new Error(imagesData.error || "Failed to load photos.");
      setAlbums((albumsData as GalleryAlbum[]).sort((a, b) => a.order - b.order));
      setImages(imagesData as GalleryImage[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load the gallery.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function addAlbum() {
    if (!newAlbumName.trim()) return;
    setError(null);
    try {
      const res = await fetch("/api/admin/gallery/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newAlbumName.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to add album.");
      setNewAlbumName("");
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add album.");
    }
  }

  async function removeAlbum(album: GalleryAlbum) {
    if (!confirm(`Delete album "${album.name}" and all its photos?`)) return;
    setError(null);
    try {
      const res = await fetch(`/api/admin/gallery/albums/${album.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete album.");
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete album.");
    }
  }

  async function addImage(albumId: string) {
    const url = pendingUpload[albumId];
    if (!url) return;
    setError(null);
    try {
      const res = await fetch("/api/admin/gallery/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ albumId, url, alt: "" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to add photo.");
      setPendingUpload((prev) => ({ ...prev, [albumId]: "" }));
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add photo.");
    }
  }

  async function removeImage(image: GalleryImage) {
    setError(null);
    try {
      const res = await fetch(`/api/admin/gallery/images/${image.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to remove photo.");
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove photo.");
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">Media / Gallery</h1>
      <p className="mt-2 text-sm text-muted">
        Organize photos into albums (e.g. Meditation Hall, Retreats, Nature/Campus). Use an album&apos;s ID in a &ldquo;Gallery Grid&rdquo; block on any page to display it.
      </p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 flex max-w-md gap-2">
        <input className={inputClass} placeholder="New album name" value={newAlbumName} onChange={(e) => setNewAlbumName(e.target.value)} />
        <button type="button" onClick={addAlbum} className={buttonPrimaryClass}>
          Add Album
        </button>
      </div>

      {!albums ? (
        <p className="mt-6 text-muted">Loading…</p>
      ) : (
        <div className="mt-8 space-y-8">
          {albums.map((album) => {
            const albumImages = images.filter((img) => img.albumId === album.id);
            return (
              <section key={album.id} className="rounded-card border border-border bg-white/40 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-ink">{album.name}</h2>
                    <p className="text-xs text-muted">Album ID: {album.id}</p>
                  </div>
                  <button type="button" onClick={() => removeAlbum(album)} className={buttonDangerClass}>
                    Delete Album
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  {albumImages.map((img) => (
                    <div key={img.id} className="relative">
                      <img src={img.url} alt={img.alt} className="h-24 w-24 rounded-card border border-border object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(img)}
                        className="absolute -right-2 -top-2 rounded-full bg-white px-2 text-xs shadow"
                        aria-label="Remove photo"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-end gap-3">
                  <ImageUploadField
                    label="Add a photo"
                    value={pendingUpload[album.id] ?? ""}
                    onChange={(url) => setPendingUpload((prev) => ({ ...prev, [album.id]: url }))}
                  />
                  <button type="button" onClick={() => addImage(album.id)} className={buttonSecondaryClass}>
                    Add to Album
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
