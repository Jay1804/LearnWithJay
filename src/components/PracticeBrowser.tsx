"use client";
import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, Download, Lightbulb } from "lucide-react";
import type { PracticeItem } from "@/lib/types";
import { Badge, levelTone } from "./ui";
import { Chips, Empty } from "./Filters";

const kinds = ["SQL", "Python", "Excel", "Case Study", "Power BI", "Business Problem"];
const KEY = "lwj-practice-done";

function PracticeCard({ p, done, toggle }: { p: PracticeItem; done: boolean; toggle: () => void }) {
  const [hint, setHint] = useState(0);
  const [showSol, setShowSol] = useState(false);
  const [answer, setAnswer] = useState(p.starter ?? "");
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Badge tone="blue">{p.kind}</Badge><Badge tone={levelTone(p.level)}>{p.level}</Badge>
        <button onClick={toggle} className={`ml-auto inline-flex items-center gap-1 text-sm font-medium ${done ? "text-emerald-600" : "text-slate-500 hover:text-slate-800"}`} aria-pressed={done}>
          {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}{done ? "Completed" : "Mark complete"}
        </button>
      </div>
      <h3 className="font-display text-lg font-bold text-slate-900">{p.title}</h3>
      <p className="mt-2 text-sm italic text-slate-600">{p.scenario}</p>
      <p className="mt-2 text-sm text-slate-800"><strong>Task:</strong> {p.task}</p>
      {p.starter !== undefined && (
        <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} spellCheck={false} aria-label="Your solution" rows={Math.min(10, answer.split("\n").length + 1)}
          className="mt-3 w-full rounded-xl bg-ink-900 p-3 font-mono text-sm text-slate-100 outline-none focus:ring-2 focus:ring-brand-500" />
      )}
      {hint > 0 && <ol className="mt-3 space-y-1 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{p.hints.slice(0, hint).map((h, i) => <li key={i}>💡 {h}</li>)}</ol>}
      {showSol && p.solution && <pre className="mt-3 overflow-x-auto rounded-xl bg-ink-900 p-3 text-sm text-emerald-200"><code>{p.solution}</code></pre>}
      <div className="mt-4 flex flex-wrap gap-2">
        {hint < p.hints.length && <button onClick={() => setHint(hint + 1)} className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-900 hover:bg-amber-200"><Lightbulb className="h-4 w-4" />Hint ({hint}/{p.hints.length})</button>}
        {p.solution && <button onClick={() => setShowSol(!showSol)} className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-200">{showSol ? "Hide" : "Reveal"} solution</button>}
        {p.datasetFile && <a href={p.datasetFile} download className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"><Download className="h-4 w-4" />Dataset</a>}
      </div>
    </article>
  );
}

export function PracticeBrowser({ items }: { items: PracticeItem[] }) {
  const [kind, setKind] = useState("all");
  const [level, setLevel] = useState("all");
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {} }, []);
  const toggle = (id: string) => setDone((d) => { const n = d.includes(id) ? d.filter((x) => x !== id) : [...d, id]; localStorage.setItem(KEY, JSON.stringify(n)); return n; });
  const list = useMemo(() => items.filter((i) => (kind === "all" || i.kind === kind) && (level === "all" || i.level === level)), [items, kind, level]);
  return (
    <div>
      <div className="mb-6 space-y-4">
        <Chips value={kind} onChange={setKind} options={[{ value: "all", label: "All types" }, ...kinds.map((k) => ({ value: k, label: k }))]} />
        <Chips value={level} onChange={setLevel} options={[{ value: "all", label: "All levels" }, ...["Beginner", "Intermediate", "Advanced"].map((k) => ({ value: k, label: k }))]} />
        <p className="text-sm text-slate-500">Progress: {done.filter((d) => items.some((i) => i.id === d)).length} / {items.length} completed (saved in your browser)</p>
      </div>
      {list.length ? <div className="grid gap-5 lg:grid-cols-2">{list.map((p) => <PracticeCard key={p.id} p={p} done={done.includes(p.id)} toggle={() => toggle(p.id)} />)}</div> : <Empty text="No exercises match these filters." />}
    </div>
  );
}
