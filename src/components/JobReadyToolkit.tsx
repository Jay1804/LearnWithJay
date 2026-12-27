"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

const KEY = "lwj-jobready"; // ids of finished tasks, kept in the learner's browser

type Task = [id: string, text: string, href: string];
const weeks: { title: string; goal: string; tasks: Task[] }[] = [
  { title: "Week 1 · Excel foundations", goal: "Clean and summarise a table.", tasks: [["w1a", "Study the Advanced Excel learning path", "/categories/advanced-excel"], ["w1b", "Get 50 Excel Formulas questions on Practice", "/practice"], ["w1c", "Rebuild the Excel Sales Dashboard yourself", "/projects/excel-dashboard"]] },
  { title: "Week 2 · SQL basics", goal: "Filter, group and join.", tasks: [["w2a", "Study the SQL learning path", "/categories/sql"], ["w2b", "Practise SQL Filtering and Group By", "/practice"], ["w2c", "Practise SQL Joins", "/practice"]] },
  { title: "Week 3 · SQL for interviews", goal: "Subqueries, CTEs and window functions.", tasks: [["w3a", "Practise Subqueries and CTEs", "/practice"], ["w3b", "Practise Window Functions and pass 35 of 50", "/practice"], ["w3c", "Answer all seven SQL Sales Analysis questions yourself", "/projects/sql-analysis"]] },
  { title: "Week 4 · Power BI and storytelling", goal: "Turn numbers into a decision.", tasks: [["w4a", "Study the Power BI learning path", "/categories/power-bi"], ["w4b", "Build a one-page report from the sample sales data", "/resources"], ["w4c", "Write three findings and one recommendation from it", "/projects/sales-dashboard"]] },
  { title: "Week 5 · Python and pandas", goal: "Load, clean and chart data.", tasks: [["w5a", "Practise Python Programming and pandas", "/practice"], ["w5b", "Explore a new CSV before analysing it", "/projects/data-explorer"], ["w5c", "Recreate the five charts with your own dataset", "/projects/python-visualisation"]] },
  { title: "Week 6 · Portfolio", goal: "Show two or three projects well.", tasks: [["w6a", "Pick a public dataset and state the business question", "/projects/case-study/pr-sqlproj"], ["w6b", "Publish the project on GitHub with a clear README", "/projects/case-study/pr-excel"], ["w6c", "Practise explaining each project in two minutes", "/projects/case-study/pr-pyviz"]] },
  { title: "Week 7 · Resume and profile", goal: "Make a recruiter want to talk.", tasks: [["w7a", "Write a one-page resume with skills and project results", "#resume"], ["w7b", "Update your LinkedIn headline, About section and project links", "#resume"], ["w7c", "Ask one person to review both", "/book-1on1"]] },
  { title: "Week 8 · Interviews and applying", goal: "Practise aloud, then apply steadily.", tasks: [["w8a", "Revise interview questions for SQL, Excel, Python and Power BI", "/interview-prep"], ["w8b", "Do one mock interview", "/book-1on1"], ["w8c", "Apply to suitable roles and keep a tracking sheet", "#interview"]] },
];
const total = weeks.reduce((n, w) => n + w.tasks.length, 0);

const bullets = [
  ["Excel", "Built an Excel sales dashboard using SUMIFS, COUNTIFS and a region selector, summarising 200 orders into KPIs and three charts."],
  ["SQL", "Answered seven business questions on sales data with SQL joins, CTEs and window functions, including target achievement and supplier margin."],
  ["Python", "Wrote a pandas and Matplotlib script that produces five charts on revenue trend, mix and top customers."],
  ["Data science", "Compared three classification models with 5-fold cross-validation on the UCI Wine dataset; logistic regression scored 98.5%."],
];

const interview = [
  ["Tell me about yourself", "Keep it under a minute: what you do now, the data skills you have built, one project, and why this role."],
  ["Explain a project", "Use this order: the problem, the data, what you did, what you found, and what you would improve."],
  ["Behavioural questions", "Use STAR: situation, task, action, result. Prepare three real examples in advance."],
  ["SQL or Excel test", "Say your plan before typing, check the row counts and handle blanks. Explain your choice if there are two ways."],
  ["A question you cannot answer", "Say what you do know and how you would find out. Do not guess confidently."],
  ["Questions to ask them", "What does a normal week look like? Which tools does the team use? What would success look like in three months?"],
];

export function JobReadyToolkit() {
  const [done, setDone] = useState<string[]>([]);
  const [copied, setCopied] = useState("");
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {} }, []);

  const toggle = (id: string) => setDone((d) => {
    const next = d.includes(id) ? d.filter((x) => x !== id) : [...d, id];
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    return next;
  });
  const count = weeks.flatMap((w) => w.tasks).filter(([id]) => done.includes(id)).length;
  const percent = Math.round((count / total) * 100);
  const current = weeks.findIndex((w) => w.tasks.some(([id]) => !done.includes(id)));
  const stage = percent >= 85 ? "Ready to apply" : percent >= 50 ? "Building your portfolio" : percent >= 20 ? "Core skills in progress" : "Getting started";
  async function copy(name: string, text: string) {
    try { await navigator.clipboard.writeText(text); setCopied(name); } catch { setCopied(""); }
  }
  const h2 = "font-display text-2xl font-bold text-slate-900";

  return (
    <div className="space-y-14">
      <section aria-label="Roadmap">
        <h2 className={h2}>Your 8-week data analyst roadmap</h2>
        <p className="mt-1 text-slate-600">Tick tasks as you finish them. Your progress is saved in this browser. Go at your own pace; a “week” can take longer.</p>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap justify-between gap-2"><p className="font-bold text-slate-900">Readiness: {percent}% · {stage}</p><p className="text-sm text-slate-500">{count} of {total} tasks</p></div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-emerald-500 transition-all" style={{ width: `${percent}%` }} /></div>
        </div>
        <div className="mt-4 grid items-start gap-4 md:grid-cols-2">
          {weeks.map((w, i) => (
            <div key={w.title} className={`rounded-2xl border bg-white p-5 ${i === current ? "border-brand-500 ring-2 ring-brand-100" : "border-slate-200"}`}>
              <h3 className="font-display font-bold text-slate-900">{w.title}</h3>
              <p className="text-sm text-slate-500">{w.goal}</p>
              <ul className="mt-3 space-y-2">
                {w.tasks.map(([id, text, href]) => (
                  <li key={id} className="flex items-start gap-2 text-sm">
                    <input type="checkbox" id={id} checked={done.includes(id)} onChange={() => toggle(id)} className="mt-1 h-4 w-4 shrink-0 accent-emerald-600" />
                    <label htmlFor={id} className={`flex-1 ${done.includes(id) ? "text-slate-400 line-through" : "text-slate-700"}`}>{text}</label>
                    <Link href={href} aria-label={`Open: ${text}`} className="shrink-0 font-semibold text-brand-700 hover:underline">Open</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="resume" className="scroll-mt-20">
        <h2 className={h2}>Resume lines you can adapt</h2>
        <p className="mt-1 text-slate-600">Use a line only after you have built that work yourself, and change the details to match what you did.</p>
        <ul className="mt-4 space-y-3">
          {bullets.map(([name, text]) => (
            <li key={name} className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
              <span className="w-28 shrink-0 text-sm font-bold text-slate-900">{name}</span>
              <span className="flex-1 text-sm text-slate-700">{text}</span>
              <button onClick={() => copy(name, text)} className="inline-flex items-center gap-1 self-start rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-200">{copied === name ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied === name ? "Copied" : "Copy"}</button>
            </li>
          ))}
        </ul>
      </section>

      <section id="interview" className="scroll-mt-20">
        <h2 className={h2}>Interview checklist</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {interview.map(([t, d]) => <details key={t} className="rounded-xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-slate-900">{t}</summary><p className="mt-2 text-sm text-slate-600">{d}</p></details>)}
        </div>
      </section>
    </div>
  );
}
