import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import type { AdminRole } from "@/lib/storage/adminUsers";

const COOKIE_NAME = "admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// Must match .env.example exactly -- it's PUBLIC, anyone who can read
// this (open-source) repo already knows it.
const PLACEHOLDER_SECRET = "change-this-to-a-long-random-string";

export interface SessionUser {
  id: string;
  email: string;
  role: AdminRole;
}

function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

/**
 * In production, refuses to sign or trust session cookies while
 * SESSION_SECRET is still the shipped placeholder, missing, or
 * suspiciously short. SESSION_SECRET signs the cookie, so a deployment
 * that kept the example value would let anyone compute a valid
 * signature themselves and forge an admin cookie without ever logging
 * in. Local development is exempt so `npm run dev` keeps working with
 * the sample `.env.local`.
 */
export function hasSecureSessionSecretConfigured(): boolean {
  const secret = process.env.SESSION_SECRET?.trim();
  if (!secret) return false;
  if (!isProduction()) return true;
  if (secret === PLACEHOLDER_SECRET || secret.length < 16) return false;
  return true;
}

function getSecret(): string {
  const secret = process.env.SESSION_SECRET?.trim();
  if (!secret) {
    throw new Error("SESSION_SECRET is not set. Copy .env.example to .env.local and set it.");
  }
  return secret;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

function encodePayload(data: SessionUser & { expiresAt: number }): string {
  return Buffer.from(JSON.stringify(data)).toString("base64url");
}

function decodePayload(encoded: string): (SessionUser & { expiresAt: number }) | null {
  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf-8"));
  } catch {
    return null;
  }
}

/** Builds a signed "<base64url-json>.<signature>" token carrying who
 * this session belongs to, so requireOwner()/getSessionUser() can check
 * the role without a database round trip on every request. No external
 * auth library -- per-user accounts still only need a signed cookie. */
export function createSessionToken(user: SessionUser): string {
  const payload = encodePayload({ ...user, expiresAt: Date.now() + SESSION_TTL_MS });
  return `${payload}.${sign(payload)}`;
}

/** Validates the session cookie and returns who it belongs to, or null
 * if there's no session, it's expired/tampered, or SESSION_SECRET isn't
 * securely configured in this environment. */
export function getSessionUser(): SessionUser | null {
  if (!hasSecureSessionSecretConfigured()) return null;
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const sigBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");
  if (sigBuffer.length !== expectedBuffer.length) return null;
  if (!timingSafeEqual(sigBuffer, expectedBuffer)) return null;

  const data = decodePayload(payload);
  if (!data || Date.now() >= data.expiresAt) return null;
  return { id: data.id, email: data.email, role: data.role };
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
export const SESSION_MAX_AGE_SECONDS = SESSION_TTL_MS / 1000;
