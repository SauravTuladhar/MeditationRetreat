import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/apiGuard";
import { retreatsStore } from "@/lib/storage/collections";
import type { Retreat } from "@/lib/types";

export async function GET() {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await retreatsStore.list());
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;
  const body = (await request.json()) as Omit<Retreat, "id">;
  if (!body.title || !body.startDate) {
    return NextResponse.json({ error: "Title and start date are required." }, { status: 400 });
  }
  if (body.order === undefined || body.order === null) {
    body.order = (await retreatsStore.list()).length;
  }
  const created = await retreatsStore.create(body);
  return NextResponse.json(created, { status: 201 });
}
