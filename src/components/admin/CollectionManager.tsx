"use client";
import { useMemo, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { SCENARIO_TOPIC, linesToArray, modulesToText, pairsToText, textToModules, textToPairs, type CollectionDef, type Field } from "@/lib/collections";

type Rec = Record<string, any>;
type Cat = { slug: string; name: string };

// Convert stored record -> editable draft (strings for text areas) and back.
function toDraft(def: CollectionDef, rec: Rec): Rec {
  const d: Rec = { [def.keyField]: rec[def.keyField] ?? "" };
  for (const f of def.fields) {
    const v = rec[f.key];
    d[f.key] = f.type === "lines" ? (v ?? []).join("\n") : f.type === "modules" ? modulesToText(v) : f.type === "pairs" ? pairsToText(v)
      : f.type === "json" ? JSON.stringify(v ?? [], null, 2) : f.type === "price" ? { amount: v?.amount ?? "", currency: v?.currency ?? "INR", originalAmount: v?.originalAmount ?? "" }
      : f.type === "boolean" ? !!v : v ?? "";
  }
  return d;
}
function fromDraft(def: CollectionDef, d: Rec): Rec {
  const out: Rec = { [def.keyField]: d[def.keyField] };
  for (const f of def.fields) {
    const v = d[f.key];
    out[f.key] = f.type === "lines" ? linesToArray(v) : f.type === "modules" ? textToModules(v) : f.type === "pairs" ? textToPairs(v) : f.type === "json" ? JSON.parse(v || "[]") : v;
  }
  return out;
}
const blank = (def: CollectionDef): Rec => {
  const d = toDraft(def, {});
  for (const f of def.fields) if (f.type === "select") d[f.key] = f.options![0];
  if (def.name === "videos") d.publishedAt = new Date().toISOString().slice(0, 10);
  return d;
};

const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

export function CollectionManager({ def, items, categories }: { def: CollectionDef; items: Rec[]; categories: Cat[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState<Rec | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const catName = (s: string) => categories.find((c) => c.slug === s)?.name ?? (s === SCENARIO_TOPIC ? "Scenario" : s);
  const list = useMemo(() => items.filter((i) => JSON.stringify(i).toLowerCase().includes(q.toLowerCase())), [items, q]);

  const set = (k: string, v: unknown) => setDraft((d) => ({ ...d!, [k]: v }));
  const open = (rec: Rec | null) => { setErr(""); setIsNew(!rec); setDraft(rec ? toDraft(def, rec) : blank(def)); };

  async function save() {
    setErr(""); setBusy(true);
    try {
      const item = fromDraft(def, draft!);
      const r = await fetch(`/api/admin/content/${def.name}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ item, isNew }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Save failed");
      setDraft(null); router.refresh();
    } catch (e) { setErr(e instanceof SyntaxError ? "One of the JSON fields isn't valid JSON." : (e as Error).message); }
    setBusy(false);
  }
  async function remove(rec: Rec) {
    if (!confirm(`Delete “${rec[def.titleKey]}”? This cannot be undone.`)) return;
    const r = await fetch(`/api/admin/content/${def.name}`, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: rec[def.keyField] }) });
    if (!r.ok) alert((await r.json().catch(() => ({}))).error ?? "Delete failed"); router.refresh();
  }
  async function upload(f: Field, e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    const fd = new FormData(); fd.append("file", file);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const j = await r.json().catch(() => ({}));
    if (r.ok) set(f.key, j.path); else setErr(j.error ?? "Upload failed");
    e.target.value = "";
  }

  function renderField(f: Field) {
    const v = draft![f.key]; const id = `f-${f.key}`;
    switch (f.type) {
      case "textarea": return <textarea id={id} className={inputCls} rows={f.key === "description" || f.key === "answer" ? 5 : 4} value={v} onChange={(e) => set(f.key, e.target.value)} />;
      case "lines": case "pairs": case "modules": case "json":
        return <textarea id={id} className={`${inputCls} font-mono`} rows={f.type === "modules" || f.type === "json" ? 10 : 5} value={v} onChange={(e) => set(f.key, e.target.value)} spellCheck={false} />;
      case "select": return <select id={id} className={inputCls} value={v} onChange={(e) => set(f.key, e.target.value)}>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>;
      case "category": case "topic":
        return <select id={id} className={inputCls} value={v} onChange={(e) => set(f.key, e.target.value)}><option value="">Select…</option>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}{f.type === "topic" && <option value={SCENARIO_TOPIC}>Real-world scenarios</option>}</select>;
      case "boolean": return <label className="flex items-center gap-2 text-sm"><input id={id} type="checkbox" checked={v} onChange={(e) => set(f.key, e.target.checked)} className="h-4 w-4" /> Yes</label>;
      case "date": return <input id={id} type="date" className={inputCls} value={v} onChange={(e) => set(f.key, e.target.value)} />;
      case "price": return (
        <div className="flex gap-2"><input id={id} type="number" min={0} placeholder="Amount" className={inputCls} value={v.amount} onChange={(e) => set(f.key, { ...v, amount: e.target.value })} />
          <input placeholder="INR" maxLength={3} className={`${inputCls} w-24 uppercase`} value={v.currency} onChange={(e) => set(f.key, { ...v, currency: e.target.value })} /></div>);
      case "file": return (
        <div className="flex gap-2"><input id={id} className={inputCls} value={v} placeholder="/files/… or https://…" onChange={(e) => set(f.key, e.target.value)} />
          <label className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg bg-slate-100 px-3 text-sm font-medium hover:bg-slate-200"><Upload className="h-4 w-4" />Upload<input type="file" className="hidden" onChange={(e) => upload(f, e)} /></label></div>);
      default: return <input id={id} className={inputCls} value={v} maxLength={f.max} placeholder={f.placeholder} onChange={(e) => set(f.key, e.target.value)} />;
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="font-display text-3xl font-bold text-slate-900">{def.label}</h1><p className="text-sm text-slate-500">{items.length} item{items.length === 1 ? "" : "s"}</p></div>
        <button onClick={() => open(null)} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"><Plus className="h-4 w-4" />New {def.singular}</button>
      </div>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${def.label.toLowerCase()}…`} className={`${inputCls} mt-5 max-w-md`} />
      <ul className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
        {list.map((rec) => (
          <li key={rec[def.keyField]} className="flex items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-900">{rec[def.titleKey]}</p>
              <p className="truncate text-xs text-slate-500">{[rec.category && catName(rec.category), rec.topic && catName(rec.topic), def.subtitleKey && def.subtitleKey !== "category" && def.subtitleKey !== "tagline" ? rec[def.subtitleKey] : null, rec.featured && "★ featured", rec.file === undefined && def.name === "resources" ? "no file" : null].filter(Boolean).join(" · ")}</p>
            </div>
            <button onClick={() => open(rec)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label={`Edit ${rec[def.titleKey]}`}><Pencil className="h-4 w-4" /></button>
            <button onClick={() => remove(rec)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label={`Delete ${rec[def.titleKey]}`}><Trash2 className="h-4 w-4" /></button>
          </li>))}
        {list.length === 0 && <li className="p-10 text-center text-slate-500">Nothing here yet.</li>}
      </ul>

      {draft && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50" role="dialog" aria-modal="true" aria-label={`${isNew ? "New" : "Edit"} ${def.singular}`}>
          <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-4"><h2 className="font-display text-xl font-bold">{isNew ? "New" : "Edit"} {def.singular}</h2><button onClick={() => setDraft(null)} aria-label="Close"><X /></button></div>
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {def.keyField === "slug" && (
                <label className="block text-sm font-medium text-slate-700">URL slug <span className="text-red-500">*</span>
                  <input className={`${inputCls} mt-1 ${isNew ? "" : "bg-slate-100"}`} value={draft.slug} readOnly={!isNew} placeholder="my-new-item" onChange={(e) => set("slug", e.target.value.toLowerCase())} />
                  <span className="text-xs font-normal text-slate-500">{isNew ? "Lowercase letters, numbers, hyphens. Cannot be changed later (it is part of the page URL)." : "Fixed after creation."}</span></label>)}
              {def.fields.map((f) => (
                <div key={f.key}><label htmlFor={`f-${f.key}`} className="block text-sm font-medium text-slate-700">{f.label}{f.required && <span className="text-red-500"> *</span>}</label>
                  <div className="mt-1">{renderField(f)}</div>{f.help && <p className="mt-1 text-xs text-slate-500">{f.help}</p>}</div>))}
            </div>
            <div className="border-t p-4">
              {err && <p role="alert" className="mb-3 rounded-lg bg-red-50 p-2 text-sm text-red-700">{err}</p>}
              <div className="flex justify-end gap-2"><button onClick={() => setDraft(null)} className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100">Cancel</button>
                <button onClick={save} disabled={busy} className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60">{busy ? "Saving…" : "Save"}</button></div>
            </div>
          </div>
        </div>)}
    </div>
  );
}
