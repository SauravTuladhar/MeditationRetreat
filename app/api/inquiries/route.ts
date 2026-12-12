import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

const INQUIRIES_FILE = path.join(process.cwd(), "data", "inquiries.json");

/**
 * Public inquiry form submissions are stored to disk rather than emailed,
 * to keep this reference implementation free of SMTP/email-provider
 * credentials. A real deployment can swap this handler for an email or
 * CRM integration without touching the public ContactPage/InquiryForm.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.email !== "string" || typeof body.message !== "string") {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!body.name.trim() || !body.email.trim() || !body.message.trim()) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }

  let existing: unknown[] = [];
  try {
    existing = JSON.parse(await fs.readFile(INQUIRIES_FILE, "utf-8"));
  } catch {
    existing = [];
  }

  existing.push({
    id: randomUUID(),
    name: body.name.trim(),
    email: body.email.trim(),
    message: body.message.trim(),
    receivedAt: new Date().toISOString(),
  });

  await fs.mkdir(path.dirname(INQUIRIES_FILE), { recursive: true });
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), "utf-8");

  return NextResponse.json({ ok: true });
}
