import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { postsStore } from "@/lib/storage/collections";
import type { BlogPost } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const posts = await postsStore.list();
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;

  const body = (await request.json()) as Omit<BlogPost, "id">;
  if (!body.title || !body.slug) {
    return NextResponse.json({ error: "Title and slug are required." }, { status: 400 });
  }
  const created = await postsStore.create(body);
  return NextResponse.json(created, { status: 201 });
}
