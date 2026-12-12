import { NextResponse } from "next/server";
import { inquiriesStore } from "@/lib/storage/collections";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.email !== "string" || typeof body.message !== "string") {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!body.name.trim() || !body.email.trim() || !body.message.trim()) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }

  await inquiriesStore.create({
    name: body.name.trim(),
    email: body.email.trim(),
    message: body.message.trim(),
    receivedAt: new Date().toISOString(),
    read: false,
  });

  return NextResponse.json({ ok: true });
}
