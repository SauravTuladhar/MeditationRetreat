import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { galleryImagesStore } from "@/lib/storage/collections";
import type { GalleryImage } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await galleryImagesStore.list());
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as Omit<GalleryImage, "id">;
  if (!body.albumId || !body.url) {
    return NextResponse.json({ error: "Album and image are required." }, { status: 400 });
  }
  if (body.order === undefined || body.order === null) {
    body.order = (await galleryImagesStore.list()).filter((i) => i.albumId === body.albumId).length;
  }
  const created = await galleryImagesStore.create(body);
  return NextResponse.json(created, { status: 201 });
}
