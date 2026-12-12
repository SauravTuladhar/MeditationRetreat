import { galleryAlbumsStore, galleryImagesStore } from "@/lib/storage/collections";
import Lightbox from "@/components/Lightbox";
import type { GalleryGridProps } from "./schema";

export default async function GalleryGrid({ heading, albumId }: GalleryGridProps) {
  const [albums, images] = await Promise.all([galleryAlbumsStore.list(), galleryImagesStore.list()]);
  const sortedAlbums = albums.sort((a, b) => a.order - b.order);
  const relevantAlbums = albumId === "all" ? sortedAlbums : sortedAlbums.filter((a) => a.id === albumId);

  return (
    <section>
      {heading && <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{heading}</h2>}
      <div className="mt-6 space-y-10">
        {relevantAlbums.map((album) => {
          const albumImages = images.filter((img) => img.albumId === album.id).sort((a, b) => a.order - b.order);
          if (albumImages.length === 0) return null;
          return (
            <div key={album.id}>
              <h3 className="mb-3 text-lg font-semibold text-ink">{album.name}</h3>
              <Lightbox images={albumImages.map((img) => ({ url: img.url, alt: img.alt, caption: img.caption }))} />
            </div>
          );
        })}
        {relevantAlbums.every((album) => images.filter((img) => img.albumId === album.id).length === 0) && (
          <p className="text-muted">No photos have been uploaded yet.</p>
        )}
      </div>
    </section>
  );
}
