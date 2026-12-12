import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { localeStore } from "@/lib/storage/collections";
import { getDefaultStrings } from "@/lib/i18n";
import type { LocaleStrings } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const overrides = await localeStore.read();
  return NextResponse.json({ ...getDefaultStrings(), ...overrides });
}

export async function PUT(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as LocaleStrings;
  const saved = await localeStore.write(body);
  return NextResponse.json(saved);
}
