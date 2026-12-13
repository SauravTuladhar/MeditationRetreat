import { NextResponse } from "next/server";
import { requireOwner } from "@/lib/auth/apiGuard";
import { getAdminUserById, updateAdminUserRole, updateAdminUserPassword, deleteAdminUser, countOwners } from "@/lib/storage/adminUsers";
import { hashPassword } from "@/lib/auth/passwords";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireOwner();
  if (unauthorized) return unauthorized;

  const user = await getAdminUserById(params.id);
  if (!user) return NextResponse.json({ error: "Not found." }, { status: 404 });

  const body = await request.json().catch(() => null);

  if (body?.role && body.role !== user.role) {
    if (user.role === "owner" && body.role === "editor" && (await countOwners()) <= 1) {
      return NextResponse.json({ error: "Can't demote the last remaining owner." }, { status: 400 });
    }
    await updateAdminUserRole(user.id, body.role === "owner" ? "owner" : "editor");
  }

  if (typeof body?.password === "string" && body.password) {
    if (body.password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
    }
    await updateAdminUserPassword(user.id, hashPassword(body.password));
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = requireOwner();
  if (unauthorized) return unauthorized;

  const user = await getAdminUserById(params.id);
  if (!user) return NextResponse.json({ error: "Not found." }, { status: 404 });

  if (user.role === "owner" && (await countOwners()) <= 1) {
    return NextResponse.json({ error: "Can't delete the last remaining owner." }, { status: 400 });
  }

  await deleteAdminUser(params.id);
  return NextResponse.json({ ok: true });
}
