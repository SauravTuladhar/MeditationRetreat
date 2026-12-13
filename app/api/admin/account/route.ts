import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { getAdminUserByEmail, updateAdminUserPassword } from "@/lib/storage/adminUsers";
import { hashPassword, verifyPassword } from "@/lib/auth/passwords";

/** Lets any signed-in user change their own password -- scoped to their
 * own account, unlike /api/admin/users/[id] which is owner-only and can
 * target anyone. */
export async function PUT(request: Request) {
  const sessionUser = getSessionUser();
  if (!sessionUser) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const currentPassword = typeof body?.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";

  if (newPassword.length < 8) {
    return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
  }

  const user = await getAdminUserByEmail(sessionUser.email);
  if (!user || !verifyPassword(currentPassword, user.passwordHash)) {
    return NextResponse.json({ error: "Current password is incorrect." }, { status: 401 });
  }

  await updateAdminUserPassword(user.id, hashPassword(newPassword));
  return NextResponse.json({ ok: true });
}
