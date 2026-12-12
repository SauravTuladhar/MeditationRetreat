import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { pagesStore } from "@/lib/storage/collections";
import type { PageDoc } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await pagesStore.list());
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as Omit<PageDoc, "id" | "updatedAt">;
  if (!body.title || !body.slug) {
    return NextResponse.json({ error: "Title and slug are required." }, { status: 400 });
  }
  const existing = await pagesStore.list();
  if (existing.some((p) => p.slug === body.slug)) {
    return NextResponse.json({ error: "A page with that slug already exists." }, { status: 409 });
  }
  const created = await pagesStore.create({ ...body, updatedAt: new Date().toISOString() });
  return NextResponse.json(created, { status: 201 });
}
