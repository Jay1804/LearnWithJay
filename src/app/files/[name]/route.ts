import { promises as fs } from "fs";
import path from "path";
import { DATA_DIR } from "@/lib/store";

export const runtime = "nodejs";

/** Serves admin-uploaded files from .data/uploads (public downloads). Strict name check prevents path traversal. */
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[\w\-]+\.[a-z0-9]+$/i.test(name)) return new Response("Not found", { status: 404 });
  try {
    const buf = await fs.readFile(path.join(DATA_DIR, "uploads", name));
    return new Response(new Uint8Array(buf), { headers: { "Content-Type": "application/octet-stream", "Content-Disposition": `attachment; filename="${name}"`, "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=3600" } });
  } catch { return new Response("Not found", { status: 404 }); }
}
