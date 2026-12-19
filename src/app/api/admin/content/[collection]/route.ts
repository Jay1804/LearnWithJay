import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import crypto from "crypto";
import { guardApi } from "@/lib/auth";
import { getDef, validate } from "@/lib/collections";
import { readCollection, writeCollection, withLock } from "@/lib/store";
import { seedFor } from "@/lib/seeds";

export const runtime = "nodejs";
type Rec = Record<string, unknown>;

const refresh = (paths: string[], def: { name: string }, key?: string) => {
  paths.forEach((p) => revalidatePath(p));
  revalidatePath("/categories/[slug]", "page"); revalidatePath("/courses/[slug]", "page"); revalidatePath("/sitemap.xml");
  // also drop the exact page (a previously cached 404 for a new slug would otherwise linger)
  if (key && def.name === "courses") revalidatePath(`/courses/${key}`);
  if (key && def.name === "categories") revalidatePath(`/categories/${key}`);
};

/** Create or update. Body: { item, isNew } */
export async function POST(req: Request, { params }: { params: Promise<{ collection: string }> }) {
  const denied = await guardApi(req); if (denied) return denied;
  const def = getDef((await params).collection);
  if (!def) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  const { item, isNew } = (await req.json().catch(() => ({}))) as { item?: Rec; isNew?: boolean };
  if (!item || typeof item !== "object") return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  return withLock(async () => {
    const cats = await readCollection<Rec>("categories", seedFor("categories"));
    const catSlugs = cats.map((c) => c.slug as string);
    const v = validate(def, item, def.name === "categories" ? [] : catSlugs);
    if (v.error) return NextResponse.json({ error: v.error }, { status: 400 });

    const list = await readCollection<Rec>(def.name, seedFor(def.name));
    let key = typeof item[def.keyField] === "string" ? (item[def.keyField] as string).trim() : "";
    if (isNew) {
      if (def.keyField === "slug") {
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(key) || key.length > 80) return NextResponse.json({ error: "Slug must be lowercase letters, numbers and hyphens (e.g. my-new-course)." }, { status: 400 });
      } else key = `${def.idPrefix}-${crypto.randomBytes(4).toString("hex")}`;
      if (list.some((x) => x[def.keyField] === key)) return NextResponse.json({ error: `That ${def.keyField} already exists.` }, { status: 409 });
      const base: Rec = def.name === "practice" ? { evaluation: { mode: "manual" } } : {};
      const rec = { [def.keyField]: key, ...base, ...v.value };
      await writeCollection(def.name, [...list, rec]);
    } else {
      const idx = list.findIndex((x) => x[def.keyField] === key);
      if (idx < 0) return NextResponse.json({ error: "Item not found" }, { status: 404 });
      const merged: Rec = { ...list[idx] };
      def.fields.forEach((f) => delete merged[f.key]); // cleared optional fields must disappear
      list[idx] = { ...merged, ...v.value };
      await writeCollection(def.name, list);
    }
    refresh(def.paths, def, key);
    return NextResponse.json({ ok: true, key });
  });
}

/** Delete. Body: { key } */
export async function DELETE(req: Request, { params }: { params: Promise<{ collection: string }> }) {
  const denied = await guardApi(req); if (denied) return denied;
  const def = getDef((await params).collection);
  if (!def) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  const { key } = (await req.json().catch(() => ({}))) as { key?: string };
  return withLock(async () => {
    const list = await readCollection<Rec>(def.name, seedFor(def.name));
    if (def.name === "categories") {
      const used = await Promise.all(["courses", "videos", "resources", "practice", "interview"].map(async (n) => (await readCollection<Rec>(n, seedFor(n))).some((x) => (x.category ?? x.topic) === key)));
      if (used.some(Boolean)) return NextResponse.json({ error: "This category is still used by courses, videos, resources, exercises or questions. Reassign or delete those first." }, { status: 409 });
    }
    const next = list.filter((x) => x[def.keyField] !== key);
    if (next.length === list.length) return NextResponse.json({ error: "Item not found" }, { status: 404 });
    await writeCollection(def.name, next);
    refresh(def.paths, def, key);
    return NextResponse.json({ ok: true });
  });
}
