"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Inquiry } from "@/lib/inquiries";

const typeLabel: Record<string, string> = { general: "General", enrollment: "Enrollment", "one-on-one": "1-on-1", collaboration: "Collaboration" };

export function InquiriesTable({ items }: { items: Inquiry[] }) {
  const router = useRouter(); const [filter, setFilter] = useState("all");
  const list = items.filter((i) => filter === "all" || i.type === filter || i.status === filter);
  async function call(method: "PATCH" | "DELETE", body: object) {
    const r = await fetch("/api/admin/inquiries", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) alert((await r.json().catch(() => ({}))).error ?? "Failed"); router.refresh();
  }
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">{["all", "new", "handled", "enrollment", "one-on-one", "general", "collaboration"].map((f) => <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3 py-1 text-sm ${filter === f ? "bg-brand-600 text-white" : "bg-white ring-1 ring-slate-200"}`}>{typeLabel[f] ?? f}</button>)}</div>
      {list.length === 0 ? <p className="rounded-2xl bg-white p-10 text-center text-slate-500 ring-1 ring-slate-200">No inquiries.</p> : (
        <ul className="space-y-3">{list.map((i) => (
          <li key={i.id} className={`rounded-2xl bg-white p-5 ring-1 ${i.status === "new" ? "ring-brand-300" : "ring-slate-200"}`}>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-slate-900">{i.name}</span>
              <a className="text-brand-600 hover:underline" href={`mailto:${i.email}`}>{i.email}</a>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">{typeLabel[i.type] ?? i.type}</span>
              {i.status === "new" && <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs text-white">New</span>}
              <span className="ml-auto text-xs text-slate-500">{new Date(i.receivedAt).toLocaleString()}</span>
            </div>
            {(i.course || i.preferred) && <p className="mt-1 text-xs text-slate-500">{i.course && <>Course: {i.course} </>}{i.preferred && <>Preferred: {i.preferred}</>}</p>}
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{i.message}</p>
            <div className="mt-3 flex gap-2 text-sm">
              <button onClick={() => call("PATCH", { id: i.id, status: i.status === "new" ? "handled" : "new" })} className="rounded-lg bg-slate-100 px-3 py-1.5 hover:bg-slate-200">{i.status === "new" ? "Mark handled" : "Mark new"}</button>
              <button onClick={() => confirm("Delete this inquiry?") && call("DELETE", { id: i.id })} className="rounded-lg px-3 py-1.5 text-red-600 hover:bg-red-50">Delete</button>
            </div>
          </li>))}</ul>)}
    </div>
  );
}
