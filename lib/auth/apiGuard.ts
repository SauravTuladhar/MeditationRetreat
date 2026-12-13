import { NextResponse } from "next/server";
import { getSessionUser } from "./session";

/** Call at the top of every admin API route handler. Returns a 401
 * response to short-circuit the handler when there is no valid session,
 * or null when the caller is authenticated and the handler should
 * continue. This exists because the UI-level redirect in
 * admin/(protected)/layout.tsx only protects page navigation -- API
 * routes are reachable directly and must check the session themselves.
 * Call getSessionUser() directly if a route needs to know *who*, not
 * just whether someone is signed in. */
export function requireAdmin(): NextResponse | null {
  if (!getSessionUser()) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }
  return null;
}

/** Like requireAdmin(), but only an "owner" may proceed -- used by the
 * user-management routes so an editor can't add/remove/promote accounts. */
export function requireOwner(): NextResponse | null {
  const user = getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }
  if (user.role !== "owner") {
    return NextResponse.json({ error: "Only an owner can do this." }, { status: 403 });
  }
  return null;
}
