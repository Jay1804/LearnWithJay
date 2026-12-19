import "server-only";
import crypto from "crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export const COOKIE = "lwj_admin";
const TTL_SECONDS = 8 * 60 * 60;

/** Admin is disabled (no default password) until ADMIN_PASSWORD and ADMIN_SESSION_SECRET are set. */
export function adminConfigured() {
  return !!process.env.ADMIN_PASSWORD && (process.env.ADMIN_SESSION_SECRET ?? "").length >= 32;
}

const b64 = (b: Buffer) => b.toString("base64url");
const sign = (payload: string) => b64(crypto.createHmac("sha256", process.env.ADMIN_SESSION_SECRET!).update(payload).digest());

export function createSessionToken() {
  const payload = b64(Buffer.from(JSON.stringify({ exp: Date.now() + TTL_SECONDS * 1000 })));
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string | null) {
  if (!token || !adminConfigured()) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = sign(payload);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  try { return JSON.parse(Buffer.from(payload, "base64url").toString()).exp > Date.now(); } catch { return false; }
}

export function checkPassword(input: string) {
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(process.env.ADMIN_PASSWORD ?? "").digest();
  return adminConfigured() && crypto.timingSafeEqual(a, b);
}

export const sessionCookieOptions = { httpOnly: true, sameSite: "strict" as const, secure: process.env.NODE_ENV === "production", path: "/", maxAge: TTL_SECONDS };

export async function isAdmin() { return verifySessionToken((await cookies()).get(COOKIE)?.value); }

/** For server components/pages. */
export async function requireAdminPage() { if (!(await isAdmin())) redirect("/admin/login"); }

/** For route handlers: returns an error Response or null. Also enforces same-origin for mutating requests. */
export async function guardApi(req: Request): Promise<Response | null> {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (req.method !== "GET") {
    const origin = req.headers.get("origin");
    const host = (await headers()).get("host");
    let ok = false;
    try { ok = !!origin && new URL(origin).host === host; } catch {}
    if (!ok) return Response.json({ error: "Bad origin" }, { status: 403 });
  }
  return null;
}

// naive in-memory login throttle: 5 failures / 15 min per IP
const attempts = new Map<string, { n: number; reset: number }>();
export function throttle(ip: string, failed?: boolean) {
  const now = Date.now();
  let a = attempts.get(ip);
  if (!a || a.reset < now) a = { n: 0, reset: now + 15 * 60 * 1000 };
  if (failed) a.n++;
  attempts.set(ip, a);
  return a.n >= 5 ? Math.ceil((a.reset - now) / 60000) : 0; // minutes locked, 0 = ok
}
