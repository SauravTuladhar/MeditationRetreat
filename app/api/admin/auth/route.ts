import { NextResponse } from "next/server";
import { checkPassword, createSessionToken, hasSecureCredentialsConfigured, SESSION_COOKIE_NAME } from "@/lib/auth/session";

export async function POST(request: Request) {
  if (!hasSecureCredentialsConfigured()) {
    return NextResponse.json(
      {
        error:
          "This deployment is still using the example ADMIN_PASSWORD/SESSION_SECRET values. An administrator must set real values in the hosting environment's settings and redeploy before anyone can log in.",
      },
      { status: 403 },
    );
  }

  const body = await request.json().catch(() => null);
  const password = typeof body?.password === "string" ? body.password : "";

  if (!checkPassword(password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, "", { path: "/", maxAge: 0 });
  return response;
}
