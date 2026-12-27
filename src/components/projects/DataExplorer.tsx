"use client";
import { useState } from "react";
import { Upload } from "lucide-react";
import { parseCsv } from "@/lib/csv";
import { Bars, type Bar } from "./Bars";

const MAX_BYTES = 5 * 1024 * 1024;
type Column = { name: string; type: "Number" | "Date" | "Text"; missing: number; distinct: number; stats: [string, string][]; bars: Bar[] };
type Report = { file: string; header: string[]; rows: string[][]; duplicates: number; columns: Column[] };

const num = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

function profile(file: string, table: string[][]): Report {
  const [header, ...rows] = table;
  const columns = header.map((name, i): Column => {
    const values = rows.map((r) => (r[i] ?? "").trim()).filter(Boolean);
    const distinct = new Set(values).size;
    const base = { name: name || `Column ${i + 1}`, missing: rows.length - values.length, distinct };
    if (values.length && values.every((v) => Number.isFinite(Number(v)))) {
      const n = values.map(Number).sort((a, b) => a - b);
      const min = n[0], max = n[n.length - 1], mid = Math.floor(n.length / 2);
      // up to 8 equal-width ranges, to show how the values are spread
      const size = (max - min) / 8 || 1;
      const bins = Array.from({ length: max === min ? 1 : 8 }, (_, b) => ({ label: `${num(min + b * size)}+`, value: 0 }));
      for (const v of n) bins[Math.min(bins.length - 1, Math.floor((v - min) / size))].value++;
      return { ...base, type: "Number", bars: bins, stats: [["Min", num(min)], ["Max", num(max)], ["Mean", num(n.reduce((s, v) => s + v, 0) / n.length)], ["Median", num(n.length % 2 ? n[mid] : (n[mid - 1] + n[mid]) / 2)]] };
    }
    const count = new Map<string, number>();
    for (const v of values) count.set(v, (count.get(v) ?? 0) + 1);
    const top = [...count].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([label, value]) => ({ label, value }));
    if (values.length && values.every((v) => /^\d{4}-\d{2}-\d{2}/.test(v))) {
      const d = [...values].sort();
      return { ...base, type: "Date", bars: [], stats: [["Earliest", d[0]], ["Latest", d[d.length - 1]]] };
    }
    return { ...base, type: "Text", stats: [], bars: top };
  });
  return { file, header, rows, columns, duplicates: rows.length - new Set(rows.map((r) => JSON.stringify(r))).size };
}

export function DataExplorer() {
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");

  function open(file: string, text: string) {
    const table = parseCsv(text);
    if (table.length < 2) { setError("That file needs a header row and at least one row of data."); setReport(null); return; }
    setError(""); setReport(profile(file, table));
  }
  async function pick(f?: File) {
    if (!f) return;
    if (f.size > MAX_BYTES) { setError("Please choose a CSV file smaller than 5 MB."); setReport(null); return; }
    open(f.name, await f.text());
  }
  async function sample() {
    try { const r = await fetch("/downloads/sales_sample.csv"); if (!r.ok) throw new Error(); open("sales_sample.csv", await r.text()); }
    catch { setError("Could not load the sample file."); }
  }

  const card = "rounded-2xl border border-slate-200 bg-white p-5";
  return (
    <div className="space-y-5">
      <div className={card}>
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white focus-within:ring-2 focus-within:ring-brand-300 hover:bg-brand-700">
            <Upload className="h-4 w-4" />Choose a CSV file
            <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
          <button onClick={sample} className="rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-200">Try the sample data</button>
        </div>
        <p className="mt-2 text-xs text-slate-500">Your file is read inside your browser and is not uploaded. Maximum 5 MB.</p>
        {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
      </div>
      {report && (<>
        <p className="font-semibold text-slate-900">{report.file}: {num(report.rows.length)} rows, {report.header.length} columns, {num(report.duplicates)} duplicate rows</p>
        <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {report.columns.map((c, i) => (
            <section key={i} className={card}>
              <h2 className="break-words font-display font-bold text-slate-900">{c.name}</h2>
              <p className="text-xs text-slate-500">{c.type} · {num(c.distinct)} distinct · {num(c.missing)} missing</p>
              {!!c.stats.length && <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">{c.stats.map(([k, v]) => <div key={k}><dt className="text-xs text-slate-500">{k}</dt><dd className="font-semibold text-slate-900">{v}</dd></div>)}</dl>}
              {!!c.bars.length && <div className="mt-3"><p className="mb-1 text-xs font-semibold text-slate-500">{c.type === "Number" ? "Rows per range" : "Most common values"}</p><Bars data={c.bars} /></div>}
            </section>
          ))}
        </div>
        <section className={card}>
          <h2 className="mb-2 font-display font-bold text-slate-900">First 10 rows</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100"><tr>{report.header.map((h, i) => <th key={i} className="whitespace-nowrap px-3 py-2">{h}</th>)}</tr></thead>
              <tbody>{report.rows.slice(0, 10).map((r, i) => <tr key={i} className="border-t border-slate-100">{report.header.map((_, j) => <td key={j} className="whitespace-nowrap px-3 py-1.5">{r[j]}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>
      </>)}
    </div>
  );
}
