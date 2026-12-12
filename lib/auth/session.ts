import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// These must match .env.example exactly. They are PUBLIC -- anyone who
// can read this (open-source) repo already knows them.
const PLACEHOLDER_PASSWORD = "change-me";
const PLACEHOLDER_SECRET = "change-this-to-a-long-random-string";

function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

/**
 * In production, refuses to treat the shipped example credentials as
 * real. This matters more than it looks: SESSION_SECRET signs the
 * session cookie, so if a deployment is still using the public example
 * value, anyone who has read .env.example on GitHub can compute a valid
 * signature themselves and forge an admin cookie WITHOUT ever calling
 * the login endpoint -- checkPassword() alone can't catch that attack.
 * The only safe fix is to fail closed everywhere (login, cookie
 * validation) whenever the configured secret/password still matches the
 * public placeholder, is empty, or is suspiciously short.
 *
 * Local development is exempt so `npm run dev` still works out of the
 * box with the sample .env.local -- only a production deployment
 * (NODE_ENV=production, which Vercel sets automatically) enforces this.
 */
export function hasSecureCredentialsConfigured(): boolean {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!password || !secret) return false;
  if (!isProduction()) return true;
  if (password === PLACEHOLDER_PASSWORD) return false;
  if (secret === PLACEHOLDER_SECRET || secret.length < 16) return false;
  return true;
}

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET is not set. Copy .env.example to .env.local and set it.");
  }
  return secret;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

/** Builds a signed "expiresAt.signature" token. No external auth library --
 * a single shared admin password is enough for the no-code CMS use case,
 * and this keeps the dependency footprint (and audit surface) minimal. */
export function createSessionToken(): string {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = String(expiresAt);
  return `${payload}.${sign(payload)}`;
}

export function isValidSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  if (!hasSecureCredentialsConfigured()) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  const sigBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");
  if (sigBuffer.length !== expectedBuffer.length) return false;
  if (!timingSafeEqual(sigBuffer, expectedBuffer)) return false;
  return Date.now() < Number(payload);
}

export function checkPassword(candidate: string): boolean {
  if (!hasSecureCredentialsConfigured()) return false;
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;

/** Server-side helper for use in Server Components / layouts. */
export function hasValidSessionCookie(): boolean {
  const token = cookies().get(COOKIE_NAME)?.value;
  return isValidSessionToken(token);
}
