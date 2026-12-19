import { NextResponse } from "next/server";
import crypto from "crypto";
import { appendInquiry } from "@/lib/inquiries";

export const runtime = "nodejs";

/**
 * Stores submissions in .data/inquiries.jsonl (viewable in /admin/inquiries) and optionally forwards to CONTACT_WEBHOOK_URL.
 * Local file storage does not persist on serverless hosts: use the webhook or the Phase 2 database there.
 */
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (clean(body.website, 50)) return NextResponse.json({ ok: true }); // honeypot
  const entry = {
    id: crypto.randomUUID(), name: clean(body.name, 100), email: clean(body.email, 150), type: clean(body.type, 30) || "general",
    course: clean(body.course, 100), preferred: clean(body.preferred, 200), message: clean(body.message, 2000),
    receivedAt: new Date().toISOString(), status: "new" as const,
  };
  if (!entry.name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (entry.message.length < 10) return NextResponse.json({ error: "Message is too short." }, { status: 400 });

  try { await appendInquiry(entry); }
  catch (e) { console.error("inquiry store failed", e); if (!process.env.CONTACT_WEBHOOK_URL) return NextResponse.json({ error: "Could not save your message. Please try again later." }, { status: 500 }); }
  if (process.env.CONTACT_WEBHOOK_URL) {
    try { await fetch(process.env.CONTACT_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) }); } catch (e) { console.error("webhook failed", e); }
  }
  return NextResponse.json({ ok: true });
}
