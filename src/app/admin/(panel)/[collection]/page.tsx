import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth";
import { getDef } from "@/lib/collections";
import { readCollection } from "@/lib/store";
import { getCategories } from "@/lib/content";
import { seedFor } from "@/lib/seeds";
import { CollectionManager } from "@/components/admin/CollectionManager";

export default async function Page({ params }: { params: Promise<{ collection: string }> }) {
  await requireAdminPage();
  const def = getDef((await params).collection);
  if (!def) notFound();
  const [items, cats] = await Promise.all([readCollection<Record<string, unknown>>(def.name, seedFor(def.name)), getCategories()]);
  return <CollectionManager key={def.name} def={def} items={items} categories={cats.map((c) => ({ slug: c.slug, name: c.name }))} />;
}
