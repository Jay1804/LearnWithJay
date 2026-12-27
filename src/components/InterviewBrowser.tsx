"use client";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, RotateCcw } from "lucide-react";
import { interviewDiagrams } from "@/data/interviewDiagrams";
import type { Category, InterviewQuestion } from "@/lib/types";
import { Badge, levelTone } from "./ui";
import { Chips, Empty, SearchBox } from "./Filters";

function Diagram({ id }: { id: string }) {
  const d = interviewDiagrams[id];
  if (!d) return null;
  return (
    <figure className="mt-4 whitespace-normal rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
      <figcaption className="mb-2 text-xs font-semibold uppercase text-slate-500">Workflow</figcaption>
      <ol className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        {d.steps.map((step, i) => (
          <li key={step} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
            {i > 0 && <ArrowRight aria-hidden className="h-4 w-4 rotate-90 text-brand-600 sm:rotate-0" />}
            <span className="rounded-lg border border-brand-200 bg-white px-3 py-2 font-medium text-slate-800">{step}</span>
          </li>
        ))}
      </ol>
      {d.loop && <p className="mt-3 flex items-center gap-2 text-brand-600"><RotateCcw aria-hidden className="h-4 w-4" />{d.loop}</p>}
    </figure>
  );
}

export function InterviewBrowser({ questions, categories }: { questions: InterviewQuestion[]; categories: Category[] }) {
  const interviewTopics = [{ slug: "all", name: "All topics" }, ...categories.map((c) => ({ slug: c.slug, name: c.name })), { slug: "scenario", name: "Real-world scenarios" }];
  const [topic, setTopic] = useState("all");
  const [diff, setDiff] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const list = useMemo(() => questions.filter((x) => (topic === "all" || x.topic === topic) && (diff === "all" || x.difficulty === diff) &&
    (q === "" || `${x.question} ${x.answer} ${(x.tags ?? []).join(" ")}`.toLowerCase().includes(q.toLowerCase()))), [questions, topic, diff, q]);
  return (
    <div>
      <div className="mb-6 space-y-4">
        <SearchBox value={q} onChange={setQ} placeholder="Search questions…" />
        <Chips value={topic} onChange={setTopic} options={interviewTopics.map((t) => ({ value: t.slug, label: t.name }))} />
        <Chips value={diff} onChange={setDiff} options={[{ value: "all", label: "All levels" }, ...["Beginner", "Intermediate", "Advanced"].map((k) => ({ value: k, label: k }))]} />
      </div>
      <p className="mb-4 text-sm text-slate-500">{list.length} question{list.length === 1 ? "" : "s"}</p>
      {list.length ? (
        <ul className="space-y-3">
          {list.map((x) => (
            <li key={x.id} className="rounded-2xl border border-slate-200 bg-white">
              <button onClick={() => setOpen(open === x.id ? null : x.id)} aria-expanded={open === x.id} className="flex w-full items-start gap-3 p-4 text-left">
                <span className="flex-1">
                  <span className="mb-1 flex flex-wrap gap-2"><Badge tone="slate">{interviewTopics.find((t) => t.slug === x.topic)?.name ?? x.topic}</Badge><Badge tone={levelTone(x.difficulty)}>{x.difficulty}</Badge></span>
                  <span className="font-medium text-slate-900">{x.question}</span>
                </span>
                <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition ${open === x.id ? "rotate-180" : ""}`} />
              </button>
              {open === x.id && <div className="whitespace-pre-line border-t border-slate-100 p-4 text-sm leading-relaxed text-slate-700">{x.answer}<Diagram id={x.id} /></div>}
            </li>
          ))}
        </ul>
      ) : <Empty text="No questions match your filters." />}
    </div>
  );
}
