"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";

/** Answer box for questions solved outside the page (Excel): the learner types the result and it is checked. */
export function ValueAnswer({ answerSql, value, onChange, onChecked }: { answerSql: string; value: string; onChange: (v: string) => void; onChecked: (correct: boolean) => void }) {
  const worker = useRef<Worker | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ correct?: boolean; message?: string; error?: string } | null>(null);

  const stop = () => { clearTimeout(timer.current); worker.current?.terminate(); worker.current = null; };
  useEffect(() => stop, []);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    setBusy(true); setResult(null);
    const w = (worker.current ??= new Worker("/runners/practice.worker.js"));
    const fail = () => { stop(); setBusy(false); setResult({ error: "Could not check your answer. Check your internet connection and try again." }); };
    clearTimeout(timer.current);
    timer.current = setTimeout(fail, 90_000);
    w.onerror = fail;
    w.onmessage = (m) => {
      if (m.data.type === "ready") return;
      clearTimeout(timer.current); setBusy(false); setResult(m.data);
      if (m.data.correct !== undefined) onChecked(m.data.correct);
    };
    w.postMessage({ lang: "value", answer: value, answerSql });
  }

  return (
    <form onSubmit={submit} className="mt-4">
      <label htmlFor="answer" className="text-sm font-semibold text-slate-900">Your result</label>
      <div className="mt-1 flex flex-col gap-2 sm:flex-row">
        <input id="answer" value={value} onChange={(e) => { onChange(e.target.value); setResult(null); }} placeholder="Type the value your formula shows" className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200" />
        <button type="submit" disabled={busy} className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"><Check className="h-4 w-4" />{busy ? "Checking…" : "Check answer"}</button>
      </div>
      <div aria-live="polite">
        {result?.correct === true && <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">✅ Correct!</p>}
        {result?.correct === false && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">❌ Not yet. {result.message}</p>}
        {result?.error && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">{result.error}</p>}
      </div>
    </form>
  );
}
