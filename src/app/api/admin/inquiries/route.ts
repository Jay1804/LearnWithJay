import { NextResponse } from "next/server";
import { guardApi } from "@/lib/auth";
import { mutateInquiries } from "@/lib/inquiries";

export const runtime = "nodejs";

/** PATCH { id, status } · DELETE { id } */
export async function PATCH(req: Request) {
  const denied = await guardApi(req); if (denied) return denied;
  const { id, status } = (await req.json().catch(() => ({}))) as { id?: string; status?: string };
  if (!id || (status !== "new" && status !== "handled")) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  await mutateInquiries((all) => all.map((x) => (x.id === id ? { ...x, status } : x)));
  return NextResponse.json({ ok: true });
}
export async function DELETE(req: Request) {
  const denied = await guardApi(req); if (denied) return denied;
  const { id } = (await req.json().catch(() => ({}))) as { id?: string };
  if (!id) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  await mutateInquiries((all) => all.filter((x) => x.id !== id));
  return NextResponse.json({ ok: true });
}
