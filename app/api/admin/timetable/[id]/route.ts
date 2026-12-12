import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { timetableStore } from "@/lib/storage/collections";
import type { TimetableRow } from "@/lib/types";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const patch = (await request.json()) as Partial<TimetableRow>;
  const updated = await timetableStore.update(params.id, patch);
  if (!updated) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const removed = await timetableStore.remove(params.id);
  if (!removed) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
