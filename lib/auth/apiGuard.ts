import { NextResponse } from "next/server";
import { hasValidSessionCookie } from "./session";

/** Call at the top of every admin API route handler. Returns a 401
 * response to short-circuit the handler when there is no valid session,
 * or null when the caller is authenticated and the handler should
 * continue. This exists because the UI-level redirect in
 * admin/(protected)/layout.tsx only protects page navigation -- API
 * routes are reachable directly and must check the session themselves. */
export function requireAdmin(): NextResponse | null {
  if (!hasValidSessionCookie()) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }
  return null;
}
