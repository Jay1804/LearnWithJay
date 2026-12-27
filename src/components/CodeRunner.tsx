"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, Play, RotateCcw } from "lucide-react";

type Result = { columns?: string[]; rows?: unknown[][]; total?: number; stdout?: string; error?: string; correct?: boolean; message?: string };
const LIMIT_MS = { sql: 10_000, python: 20_000 };

export function CodeRunner({ lang, code, starter, solution, tests, onChange, onChecked }: {
  lang: "sql" | "python"; code: string; starter: string; solution?: string; tests?: string;
  onChange: (v: string) => void; onChecked: (correct: boolean) => void;
}) {
  const worker = useRef<Worker | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [status, setStatus] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const canCheck = lang === "sql" ? !!solution : !!tests;

  const stop = () => { clearTimeout(timer.current); worker.current?.terminate(); worker.current = null; };
  useEffect(() => stop, []);

  function run(check: boolean) {
    setResult(null);
    setStatus(worker.current ? "Running…" : lang === "sql" ? "Loading the SQL engine…" : "Loading Python (the first run can take a little while)…");
    const w = (worker.current ??= new Worker("/runners/practice.worker.js"));
    const finish = (r: Result) => { clearTimeout(timer.current); setStatus(""); setResult(r); if (check && r.correct !== undefined) onChecked(r.correct); };
    // generous limit while downloading; the strict one starts when the engine reports ready
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { stop(); finish({ error: "The engine took too long to load. Check your internet connection and try again." }); }, 90_000);
    w.onmessage = (e) => {
      if (e.data.type === "ready") {
        setStatus("Running…");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => { stop(); finish({ error: "Stopped: your code ran too long. Look for an endless loop." }); }, LIMIT_MS[lang]);
      } else finish(e.data);
    };
    w.onerror = () => { stop(); finish({ error: "The code engine could not start. Please refresh and try again." }); };
    w.postMessage({ lang, code, check, solution: check ? solution : undefined, tests: check ? tests : undefined });
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(false); }
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const t = e.currentTarget, at = t.selectionStart;
      onChange(code.slice(0, at) + "    " + code.slice(t.selectionEnd));
      requestAnimationFrame(() => t.setSelectionRange(at + 4, at + 4));
    }
    if (e.key === "Escape") e.currentTarget.blur();
  }

  const btn = "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold disabled:opacity-60";
  return (
    <div className="mt-4">
      <textarea value={code} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} spellCheck={false} aria-label="Your code"
        rows={Math.min(18, Math.max(7, code.split("\n").length + 1))}
        className="w-full rounded-xl bg-ink-900 p-3 font-mono text-sm text-slate-100 outline-none focus:ring-2 focus:ring-brand-500" />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button onClick={() => run(false)} disabled={!!status} className={`${btn} bg-brand-600 text-white hover:bg-brand-700`}><Play className="h-4 w-4" />Run</button>
        {canCheck && <button onClick={() => run(true)} disabled={!!status} className={`${btn} bg-emerald-600 text-white hover:bg-emerald-700`}><Check className="h-4 w-4" />Check answer</button>}
        <button onClick={() => { onChange(starter); setResult(null); }} className={`${btn} bg-slate-100 text-slate-800 hover:bg-slate-200`}><RotateCcw className="h-4 w-4" />Reset</button>
        <span className="text-xs text-slate-500">{status || "Ctrl + Enter to run"}</span>
      </div>
      <div aria-live="polite">
        {result?.correct === true && <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">✅ Correct!</p>}
        {result?.correct === false && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">❌ Not yet. {result.message}</p>}
        {result?.error && <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-red-50 p-3 text-sm text-red-800">{result.error}</pre>}
        {result?.stdout && <pre className="mt-3 max-h-64 overflow-auto rounded-xl bg-slate-100 p-3 text-sm text-slate-800">{result.stdout}</pre>}
        {lang === "python" && result && !result.stdout && !result.error && result.correct === undefined && <p className="mt-3 text-sm text-slate-500">Ran without errors. Use print() to see output.</p>}
        {result?.columns && (
          <div className="mt-3">
            <div className="max-h-72 overflow-auto rounded-xl ring-1 ring-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="sticky top-0 bg-slate-100"><tr>{result.columns.map((c, i) => <th key={i} className="px-3 py-2 font-semibold">{c}</th>)}</tr></thead>
                <tbody>{result.rows!.map((r, i) => <tr key={i} className="border-t border-slate-100">{r.map((v, j) => <td key={j} className="whitespace-nowrap px-3 py-1.5">{v === null ? <em className="text-slate-400">NULL</em> : String(v)}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p className="mt-1 text-xs text-slate-500">{result.total} row{result.total === 1 ? "" : "s"}{(result.total ?? 0) > 100 ? " (showing 100)" : ""}</p>
          </div>
        )}
      </div>
    </div>
  );
}
