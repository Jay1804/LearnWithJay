"use client";
import { useState } from "react";
import { Download } from "lucide-react";
import { CodeRunner } from "@/components/CodeRunner";
import questions from "@/data/sqlProject.json";

export function SqlProject() {
  const [at, setAt] = useState(0);
  const [code, setCode] = useState(questions[0].sql);
  const x = questions[at];
  return (
    <div className="space-y-5">
      <a href="/downloads/sales_analysis.sql" download className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"><Download className="h-4 w-4" />Download the SQL script</a>
      <a href="/downloads/sales_analysis_setup.sql" download className="ml-3 text-sm font-semibold text-brand-700 underline">Tables and data (setup script)</a>
      <div className="grid items-start gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
        <ol className="rounded-2xl border border-slate-200 bg-white p-2">
          {questions.map((item, i) => <li key={item.q}><button onClick={() => { setAt(i); setCode(item.sql); }} aria-current={i === at} className={`w-full rounded-xl p-3 text-left text-sm ${i === at ? "bg-brand-50 font-semibold text-slate-900" : "text-slate-700 hover:bg-slate-50"}`}>{i + 1}. {item.q}</button></li>)}
        </ol>
        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-xl font-bold text-slate-900">{x.q}</h2>
          <p className="mt-1 text-xs text-slate-500">Uses: {x.skill}</p>
          <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900"><strong>Finding:</strong> {x.finding}</p>
          {/* keyed so results from the previous question are cleared */}
          <CodeRunner key={at} lang="sql" code={code} starter={x.sql} onChange={setCode} onChecked={() => {}} />
        </article>
      </div>
      <p className="text-sm text-slate-500">The data is made-up sample data.</p>
    </div>
  );
}
