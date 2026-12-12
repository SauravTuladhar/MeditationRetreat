import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { timetableStore } from "@/lib/storage/collections";
import type { TimetableRow } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await timetableStore.list());
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as Omit<TimetableRow, "id">;
  if (body.order === undefined || body.order === null) {
    body.order = (await timetableStore.list()).length;
  }
  const created = await timetableStore.create(body);
  return NextResponse.json(created, { status: 201 });
}
