import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { siteIdentityStore } from "@/lib/storage/collections";
import type { SiteIdentitySettings } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await siteIdentityStore.read());
}

export async function PUT(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as SiteIdentitySettings;
  if (!body.name || !body.name.trim()) {
    return NextResponse.json({ error: "Organization name is required." }, { status: 400 });
  }
  const saved = await siteIdentityStore.write({ name: body.name.trim(), logoUrl: body.logoUrl?.trim() || undefined });
  return NextResponse.json(saved);
}
