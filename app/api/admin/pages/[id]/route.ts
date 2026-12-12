import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { pagesStore } from "@/lib/storage/collections";
import type { PageDoc } from "@/lib/types";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const page = await pagesStore.get(params.id);
  if (!page) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(page);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const existing = await pagesStore.get(params.id);
  if (!existing) return NextResponse.json({ error: "Not found." }, { status: 404 });

  const patch = (await request.json()) as Partial<PageDoc>;
  if (existing.locked && patch.slug && patch.slug !== existing.slug) {
    return NextResponse.json({ error: "This page's slug is locked because a route depends on it." }, { status: 400 });
  }
  const updated = await pagesStore.update(params.id, { ...patch, updatedAt: new Date().toISOString() });
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const existing = await pagesStore.get(params.id);
  if (!existing) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (existing.locked) {
    return NextResponse.json({ error: "This is a built-in page and cannot be deleted." }, { status: 400 });
  }
  await pagesStore.remove(params.id);
  return NextResponse.json({ ok: true });
}
