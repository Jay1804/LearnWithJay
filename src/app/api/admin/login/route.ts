import { NextResponse } from "next/server";
import { COOKIE, adminConfigured, checkPassword, createSessionToken, sessionCookieOptions, throttle } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!adminConfigured()) return NextResponse.json({ error: "Admin is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET." }, { status: 503 });
  const origin = req.headers.get("origin");
  try { if (!origin || new URL(origin).host !== req.headers.get("host")) throw 0; } catch { return NextResponse.json({ error: "Bad origin" }, { status: 403 }); }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const locked = throttle(ip);
  if (locked) return NextResponse.json({ error: `Too many attempts. Try again in ${locked} minute(s).` }, { status: 429 });
  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  if (typeof password !== "string" || !checkPassword(password)) {
    throttle(ip, true);
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, createSessionToken(), sessionCookieOptions);
  return res;
}
