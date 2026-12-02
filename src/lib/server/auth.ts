import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import type { AuthUser } from "@/types/tourbazz";

export const SESSION_COOKIE_NAME = "tourbazz_session";

const globalForSecret = globalThis as unknown as {
  __tourbazzSessionSecret?: string;
};

function getSessionSecret(): string {
  if (process.env.TOURBAZZ_SESSION_SECRET) {
    return process.env.TOURBAZZ_SESSION_SECRET;
  }
  if (!globalForSecret.__tourbazzSessionSecret) {
    globalForSecret.__tourbazzSessionSecret = randomBytes(32).toString("hex");
  }
  return globalForSecret.__tourbazzSessionSecret;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, originalHex] = stored.split(":");
  if (!salt || !originalHex) return false;
  const candidate = scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, "hex");
  if (candidate.length !== original.length) return false;
  return timingSafeEqual(candidate, original);
}

interface SessionPayload {
  uid: string;
  name: string;
  email: string;
  phone: string;
  role: AuthUser["role"];
  createdAt: string;
  exp: number;
}

export function createSessionToken(user: AuthUser): string {
  const payload: SessionPayload = {
    uid: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    createdAt: user.createdAt,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token?: string | null): AuthUser | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;

  const expectedSig = createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!parsed.uid || Date.now() > parsed.exp) return null;
    return {
      id: parsed.uid,
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone,
      role: parsed.role,
      createdAt: parsed.createdAt,
    };
  } catch {
    return null;
  }
}

export async function getAuthenticatedUserFromCookies(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function attachSessionCookie(response: NextResponse, user: AuthUser) {
  const token = createSessionToken(user);
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
