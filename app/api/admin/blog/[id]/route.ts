import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { postsStore } from "@/lib/storage/collections";
import type { BlogPost } from "@/lib/types";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const post = await postsStore.get(params.id);
  if (!post) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(post);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const patch = (await request.json()) as Partial<BlogPost>;
  const updated = await postsStore.update(params.id, patch);
  if (!updated) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const removed = await postsStore.remove(params.id);
  if (!removed) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
