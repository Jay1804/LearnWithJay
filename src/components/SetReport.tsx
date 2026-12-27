"use client";
import { useState } from "react";
import { Copy, RefreshCw, X } from "lucide-react";
import type { PracticeItem } from "@/lib/types";

/** `peeked`: the solution was opened before the question was answered correctly. */
export type Result = { ok: boolean; tries: number; peeked: boolean };

const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

/** End-of-set evaluation of one topic set. */
export function SetReport({ topic, questions, results, onOpen, onClose, onNewSet }: {
  topic: string; questions: PracticeItem[]; results: Record<string, Result>;
  onOpen: (id: string) => void; onClose: () => void; onNewSet: () => void;
}) {
  const [name, setName] = useState("");
  const [copied, setCopied] = useState("");

  const solved = (q: PracticeItem) => !!results[q.id]?.ok && !results[q.id].peeked;
  const score = questions.filter(solved).length;
  const percent = Math.round((score / questions.length) * 100);
  const attempted = questions.filter((q) => results[q.id]?.tries).length;
  const wrong = questions.filter((q) => results[q.id]?.tries && !results[q.id].ok).length;
  const helped = questions.filter((q) => results[q.id]?.ok && results[q.id].peeked).length;
  const grade = percent >= 85 ? "Excellent" : percent >= 70 ? "Good" : percent >= 50 ? "Getting there" : "Needs more practice";
  const levels = LEVELS.map((level) => {
    const all = questions.filter((q) => q.level === level);
    return { level, total: all.length, score: all.filter(solved).length };
  }).filter((l) => l.total);
  // the level with the lowest share of correct answers is what to work on next
  const weakest = levels.filter((l) => l.score < l.total).sort((a, b) => a.score / a.total - b.score / b.total)[0];
  const advice = !weakest ? "Every question solved. Try another topic." : `Work on the ${weakest.level.toLowerCase()} questions next (${weakest.score} of ${weakest.total} correct).`;
  const revisit = questions.map((q, n) => ({ q, n: n + 1 })).filter(({ q }) => !solved(q));

  async function copy() {
    const text = [
      `LearnWithJay practice result${name.trim() ? ` for ${name.trim()}` : ""}`,
      `Topic: ${topic}`, `Date: ${new Date().toLocaleDateString()}`,
      `Score: ${score}/${questions.length} (${percent}%) - ${grade}`,
      `Attempted: ${attempted}, wrong: ${wrong}, correct after viewing solution: ${helped}`,
      ...levels.map((l) => `${l.level}: ${l.score}/${l.total}`),
    ].join("\n");
    try { await navigator.clipboard.writeText(text); setCopied("Copied. Paste it into a message or email."); }
    catch { setCopied("Copying is blocked by your browser. Take a screenshot instead."); }
  }

  const stats = [["Attempted", attempted], ["Wrong", wrong], ["Not attempted", questions.length - attempted], ["Correct after solution (not scored)", helped]] as const;
  const btn = "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold";
  return (
    <section aria-label="Your evaluation" className="mb-5 rounded-2xl border-2 border-emerald-500 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">Your evaluation: {topic}</h3>
          <p className="mt-1 text-3xl font-bold text-emerald-700">{score}/{questions.length} <span className="text-base font-semibold text-slate-700">({percent}%) {grade}</span></p>
          <p className="mt-1 text-sm text-slate-600">{advice}</p>
        </div>
        <button onClick={onClose} aria-label="Close evaluation" className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map(([label, n]) => <div key={label} className="rounded-xl bg-slate-50 p-3"><dt className="text-xs text-slate-500">{label}</dt><dd className="text-lg font-bold text-slate-900">{n}</dd></div>)}
      </dl>
      <ul className="mt-4 space-y-2">
        {levels.map((l) => (
          <li key={l.level} className="text-sm text-slate-700">
            <div className="flex justify-between"><span>{l.level}</span><span>{l.score}/{l.total}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-emerald-500" style={{ width: `${(l.score / l.total) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
      {!!revisit.length && (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm font-semibold text-slate-800">Questions to revisit ({revisit.length})</summary>
          <ul className="mt-2 max-h-56 overflow-y-auto text-sm">
            {revisit.map(({ q, n }) => <li key={q.id}><button onClick={() => onOpen(q.id)} className="w-full rounded-lg px-2 py-1 text-left text-brand-700 hover:bg-slate-50">{n}. {q.title}</button></li>)}
          </ul>
        </details>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <input value={name} onChange={(e) => { setName(e.target.value); setCopied(""); }} placeholder="Your name (optional)" aria-label="Your name" className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-500" />
        <button onClick={copy} className={`${btn} bg-slate-100 text-slate-800 hover:bg-slate-200`}><Copy className="h-4 w-4" />Copy result</button>
        <button onClick={onNewSet} className={`${btn} bg-brand-600 text-white hover:bg-brand-700`}><RefreshCw className="h-4 w-4" />Try a new set</button>
      </div>
      <p aria-live="polite" className="mt-2 text-xs text-slate-500">{copied || "Only “Check answer” counts. Your result stays in this browser."}</p>
    </section>
  );
}
