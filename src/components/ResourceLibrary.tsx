"use client";
import { useMemo, useState } from "react";
import type { Category, Resource } from "@/lib/types";
import { ResourceCard } from "./Cards";
import { Chips, Empty, SearchBox } from "./Filters";

export function ResourceLibrary({ resources, categories, initialCategory = "all" }: { resources: Resource[]; categories: Category[]; initialCategory?: string }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(initialCategory);
  const [type, setType] = useState("all");
  const names = useMemo(() => Object.fromEntries(categories.map((c) => [c.slug, c.name])), [categories]);
  const types = useMemo(() => Array.from(new Set(resources.map((r) => r.type))), [resources]);
  const list = useMemo(() => resources.filter((r) =>
    (cat === "all" || r.category === cat) && (type === "all" || r.type === type) &&
    (q === "" || `${r.title} ${r.description} ${r.type}`.toLowerCase().includes(q.toLowerCase()))), [resources, q, cat, type]);
  return (
    <div>
      <div className="mb-6 space-y-4">
        <SearchBox value={q} onChange={setQ} placeholder="Search notes, datasets, notebooks…" />
        <Chips value={cat} onChange={setCat} options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c.slug, label: c.name }))]} />
        <Chips value={type} onChange={setType} options={[{ value: "all", label: "All types" }, ...types.map((t) => ({ value: t, label: t }))]} />
      </div>
      <p className="mb-4 text-sm text-slate-500">{list.length} resource{list.length === 1 ? "" : "s"}</p>
      {list.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((r) => <ResourceCard key={r.id} r={r} catName={names[r.category]} />)}</div> : <Empty text="No resources match your search." />}
    </div>
  );
}
