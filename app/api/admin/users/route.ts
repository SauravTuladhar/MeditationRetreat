import { NextResponse } from "next/server";
import { requireOwner } from "@/lib/auth/apiGuard";
import { listAdminUsers, createAdminUser, getAdminUserByEmail, type AdminRole } from "@/lib/storage/adminUsers";
import { hashPassword } from "@/lib/auth/passwords";

export async function GET() {
  const unauthorized = requireOwner();
  if (unauthorized) return unauthorized;
  return NextResponse.json(await listAdminUsers());
}

export async function POST(request: Request) {
  const unauthorized = requireOwner();
  if (unauthorized) return unauthorized;

  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  const role: AdminRole = body?.role === "owner" ? "owner" : "editor";

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }
  if (await getAdminUserByEmail(email)) {
    return NextResponse.json({ error: "A user with that email already exists." }, { status: 409 });
  }

  const created = await createAdminUser({ email, passwordHash: hashPassword(password), role });
  return NextResponse.json(created, { status: 201 });
}
