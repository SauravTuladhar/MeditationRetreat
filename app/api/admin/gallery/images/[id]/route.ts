import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { galleryImagesStore } from "@/lib/storage/collections";
import type { GalleryImage } from "@/lib/types";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const patch = (await request.json()) as Partial<GalleryImage>;
  const updated = await galleryImagesStore.update(params.id, patch);
  if (!updated) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const removed = await galleryImagesStore.remove(params.id);
  if (!removed) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
