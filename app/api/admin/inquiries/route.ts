import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { inquiriesStore } from "@/lib/storage/collections";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await inquiriesStore.list());
}
