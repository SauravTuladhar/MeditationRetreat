import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { galleryAlbumsStore } from "@/lib/storage/collections";
import type { GalleryAlbum } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await galleryAlbumsStore.list());
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as Omit<GalleryAlbum, "id">;
  if (!body.name) return NextResponse.json({ error: "Name is required." }, { status: 400 });
  if (body.order === undefined || body.order === null) {
    body.order = (await galleryAlbumsStore.list()).length;
  }
  const created = await galleryAlbumsStore.create(body);
  return NextResponse.json(created, { status: 201 });
}
