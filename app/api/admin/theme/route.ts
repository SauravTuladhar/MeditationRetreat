import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { themeSettingsStore } from "@/lib/storage/collections";
import { DEFAULT_THEME } from "@/lib/theme/defaultTheme";
import type { ThemeSettings } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await themeSettingsStore.read());
}

export async function PUT(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as ThemeSettings;
  const saved = await themeSettingsStore.write(body);
  return NextResponse.json(saved);
}

export async function DELETE() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const saved = await themeSettingsStore.write(DEFAULT_THEME);
  return NextResponse.json(saved);
}
