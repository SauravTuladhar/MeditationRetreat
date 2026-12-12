import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { galleryAlbumsStore, galleryImagesStore } from "@/lib/storage/collections";
import type { GalleryAlbum } from "@/lib/types";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const patch = (await request.json()) as Partial<GalleryAlbum>;
  const updated = await galleryAlbumsStore.update(params.id, patch);
  if (!updated) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const removed = await galleryAlbumsStore.remove(params.id);
  if (!removed) return NextResponse.json({ error: "Not found." }, { status: 404 });
  // Keep the gallery-images collection consistent: an album's photos
  // can't be orphaned pointing at a deleted album.
  const images = await galleryImagesStore.list();
  await Promise.all(images.filter((img) => img.albumId === params.id).map((img) => galleryImagesStore.remove(img.id)));
  return NextResponse.json({ ok: true });
}
