import { NextResponse } from "next/server";
import { createSessionToken, hasSecureSessionSecretConfigured, SESSION_COOKIE_NAME, SESSION_MAX_AGE_SECONDS } from "@/lib/auth/session";
import { getAdminUserByEmail } from "@/lib/storage/adminUsers";
import { verifyPassword } from "@/lib/auth/passwords";

export async function POST(request: Request) {
  if (!hasSecureSessionSecretConfigured()) {
    return NextResponse.json(
      {
        error:
          "This deployment is still using the example SESSION_SECRET value. An administrator must set a real value in the hosting environment's settings and redeploy before anyone can log in.",
      },
      { status: 403 },
    );
  }

  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  const user = email ? await getAdminUserByEmail(email) : null;
  // Same generic error whether the email doesn't exist or the password is
  // wrong, so a caller can't use this endpoint to enumerate valid emails.
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, createSessionToken({ id: user.id, email: user.email, role: user.role }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, "", { path: "/", maxAge: 0 });
  return response;
}
