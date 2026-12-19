import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { guardApi } from "@/lib/auth";
import { DATA_DIR } from "@/lib/store";

export const runtime = "nodejs";
const MAX = 25 * 1024 * 1024;
const ALLOWED = new Set([".pdf", ".csv", ".xlsx", ".xls", ".ipynb", ".pbix", ".sql", ".py", ".zip", ".txt", ".md", ".json", ".docx", ".pptx"]);

export async function POST(req: Request) {
  const denied = await guardApi(req); if (denied) return denied;
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: "File is larger than 25 MB." }, { status: 413 });
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED.has(ext)) return NextResponse.json({ error: `File type ${ext || "(none)"} is not allowed.` }, { status: 400 });
  const base = path.basename(file.name, ext).replace(/[^\w\-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "file";
  const name = `${base}-${crypto.randomBytes(3).toString("hex")}${ext}`;
  const dir = path.join(DATA_DIR, "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ ok: true, path: `/files/${name}`, name });
}
