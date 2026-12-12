import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { donationsSettingsStore } from "@/lib/storage/collections";
import type { DonationSettings } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await donationsSettingsStore.read());
}

export async function PUT(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as DonationSettings;
  const saved = await donationsSettingsStore.write(body);
  return NextResponse.json(saved);
}
