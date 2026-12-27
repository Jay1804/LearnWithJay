"use client";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Circle, Download, Lightbulb, PlayCircle, Search, X } from "lucide-react";
import type { PracticeItem, PracticeKind } from "@/lib/types";
import { Badge, levelTone } from "./ui";
import { Empty } from "./Filters";
import { CodeRunner } from "./CodeRunner";
import { ValueAnswer } from "./ValueAnswer";
import { SetReport, type Result } from "./SetReport";
import { buildQuestions, findTopic, newSeed, topicSets, type TopicSet } from "@/data/topicSets";

const kinds: PracticeKind[] = ["SQL", "Python", "Excel", "Power BI", "Case Study", "Business Problem"];
const order = { Beginner: 0, Intermediate: 1, Advanced: 2 };
const DONE = "lwj-practice-done";
const CODE = "lwj-practice-code";
const SET = "lwj-practice-set"; // the current topic set: { id, seed }
const RESULT = "lwj-practice-result"; // topic-question results, for the evaluation

const load = <T,>(key: string, fallback: T): T => { try { return JSON.parse(localStorage.getItem(key) ?? "") as T; } catch { return fallback; } };
const save = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };

function Exercise({ p, done, setDone, code, setCode, assessed, onChecked, onPeek }: {
  p: PracticeItem; done: boolean; setDone: (v: boolean) => void; code: string; setCode: (v: string) => void;
  /** Part of a topic set: completion comes only from checked answers. */
  assessed: boolean; onChecked: (correct: boolean) => void; onPeek: () => void;
}) {
  const [hint, setHint] = useState(0);
  const [showSol, setShowSol] = useState(false);
  const lang = p.kind === "SQL" ? "sql" : p.kind === "Python" ? "python" : null;
  return (
    <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Badge tone="blue">{p.kind}</Badge><Badge tone={levelTone(p.level)}>{p.level}</Badge>
        {!assessed && <button onClick={() => setDone(!done)} aria-pressed={done} className={`ml-auto inline-flex items-center gap-1 text-sm font-medium ${done ? "text-emerald-600" : "text-slate-500 hover:text-slate-800"}`}>
          {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}{done ? "Completed" : "Mark complete"}
        </button>}
      </div>
      <h2 className="font-display text-xl font-bold text-slate-900">{p.title}</h2>
      {p.scenario && <p className="mt-2 text-sm italic text-slate-600">{p.scenario}</p>}
      <p className="mt-3 whitespace-pre-line text-sm text-slate-800"><strong>Task:</strong> {p.task}</p>
      {!!p.steps?.length && <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-700">{p.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>}
      {lang === "sql" && <p className="mt-3 rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-600">orders(order_id, order_date, customer, region, product, category, quantity, unit_price)<br />employees(emp_id, name, department, salary, hire_date, manager_id)<br />products(product, supplier, cost)<br />regions(region, manager, target)</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {p.videoId && <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(p.videoId)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"><PlayCircle className="h-4 w-4" />Watch the lesson</a>}
        {p.datasetFile && <a href={p.datasetFile} download className="inline-flex items-center gap-1 rounded-lg border border-brand-600 px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"><Download className="h-4 w-4" />Practice file</a>}
      </div>
      {lang && <CodeRunner lang={lang} code={code} starter={p.starter ?? ""} solution={p.solution} tests={p.tests} onChange={setCode} onChecked={onChecked} />}
      {p.answerSql && <ValueAnswer answerSql={p.answerSql} value={code} onChange={setCode} onChecked={onChecked} />}
      {hint > 0 && <ol className="mt-3 space-y-1 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{p.hints.slice(0, hint).map((h, i) => <li key={i}>💡 {h}</li>)}</ol>}
      {showSol && p.solution && <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl bg-ink-900 p-3 text-sm text-emerald-200"><code>{p.solution}</code></pre>}
      <div className="mt-3 flex flex-wrap gap-2">
        {hint < (p.hints?.length ?? 0) && <button onClick={() => setHint(hint + 1)} className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-900 hover:bg-amber-200"><Lightbulb className="h-4 w-4" />Hint ({hint}/{p.hints.length})</button>}
        {p.solution && <button onClick={() => { if (!showSol) onPeek(); setShowSol(!showSol); }} className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-200">{showSol ? "Hide" : "Show"} solution</button>}
        {assessed && !done && !showSol && <span className="self-center text-xs text-slate-500">Opening the solution first means this one won’t count in your score.</span>}
      </div>
    </article>
  );
}

export function PracticeBrowser({ items }: { items: PracticeItem[] }) {
  const tabs = kinds.filter((k) => items.some((i) => i.kind === k));
  const inKind = (k: PracticeKind) => items.filter((i) => i.kind === k).sort((a, b) => order[a.level] - order[b.level]);
  const [kind, setKind] = useState<PracticeKind>(tabs[0]);
  const [selected, setSelected] = useState<string | null>(null);
  const [done, setDoneList] = useState<string[]>([]);
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [topic, setTopic] = useState<TopicSet | null>(null);
  const [generated, setGenerated] = useState<PracticeItem[]>([]);
  const [query, setQuery] = useState("");
  const [notFound, setNotFound] = useState("");
  const [results, setResults] = useState<Record<string, Result>>({});
  const [report, setReport] = useState(false);

  useEffect(() => {
    setDoneList(load(DONE, []));
    setCodes(load(CODE, {}));
    const linked = items.find((i) => `#${i.id}` === window.location.hash);
    if (linked) { setKind(linked.kind); setSelected(linked.id); }
    setResults(load(RESULT, {}));
    // reopen the set the learner was working on: same seed, same questions
    const fromLink = window.location.hash.match(/^#t-(.+)-([a-z0-9]+)-\d+$/);
    const saved = fromLink ? { id: fromLink[1], seed: fromLink[2] } : linked ? null : load<{ id: string; seed: string } | null>(SET, null);
    const set = saved && topicSets.find((s) => s.id === saved.id);
    if (set) { setTopic(set); setQuery(set.name); setGenerated(buildQuestions(set, saved.seed)); if (fromLink) setSelected(window.location.hash.slice(1)); }
  }, [items]);

  const list = topic ? generated : inKind(kind);
  const current = list.find((i) => i.id === selected) ?? list[0];
  const showTopic = (name: string) => {
    const set = findTopic(name);
    setQuery(set ? set.name : name); setNotFound(set ? "" : name);
    if (!set) return;
    if (!report && generated.some((q) => results[q.id]?.tries) && !window.confirm("Start a new set? Your score for the current set will be lost.")) return;
    const seed = newSeed();
    save(SET, { id: set.id, seed });
    setTopic(set); setGenerated(buildQuestions(set, seed)); setSelected(null); setReport(false);
    window.history.replaceState(null, "", window.location.pathname);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); showTopic(query); };
  const clearTopic = () => { save(SET, null); setReport(false); setGenerated([]); setTopic(null); setQuery(""); setNotFound(""); setSelected(null); window.history.replaceState(null, "", window.location.pathname); };
  const isDone = (id: string) => (topic ? !!results[id]?.ok : done.includes(id));
  const completed = list.filter((i) => isDone(i.id)).length;
  const open = (id: string) => { setSelected(id); window.history.replaceState(null, "", `#${id}`); };
  const setDone = (id: string, value: boolean) => setDoneList((d) => { const n = value ? [...new Set([...d, id])] : d.filter((x) => x !== id); save(DONE, n); return n; });
  const record = (id: string, change: (r: Result) => Result) => setResults((all) => { const n = { ...all, [id]: change(all[id] ?? { ok: false, tries: 0, peeked: false }) }; save(RESULT, n); return n; });
  const onChecked = (id: string, correct: boolean) => {
    if (topic) record(id, (r) => ({ ...r, tries: r.tries + 1, ok: r.ok || correct }));
    else if (correct) setDone(id, true);
  };
  const onPeek = (id: string) => { if (topic) record(id, (r) => (r.ok ? r : { ...r, peeked: true })); };
  const setCode = (id: string, value: string) => setCodes((c) => { const n = { ...c, [id]: value }; save(CODE, n); return n; });

  return (
    <div>
      <form onSubmit={submit} className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
        <label htmlFor="topic" className="font-display font-bold text-slate-900">Practise any topic: get 50 questions</label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input id="topic" list="topic-list" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type a topic, e.g. window functions, subquery, Python programming" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200" />
          <datalist id="topic-list">{topicSets.map((s) => <option key={s.id} value={s.name} />)}</datalist>
          <button type="submit" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"><Search className="h-4 w-4" />Get questions</button>
        </div>
        {notFound && <p role="alert" className="mt-2 text-sm text-amber-800">No question set for “{notFound}” yet. Pick one of the topics below.</p>}
        <div className="mt-3 flex flex-wrap gap-2">{topicSets.map((s) => <button type="button" key={s.id} onClick={() => showTopic(s.name)} className={`rounded-full px-3 py-1 text-xs font-medium ${topic?.id === s.id ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{s.name}</button>)}</div>
      </form>
      {topic && <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl font-bold text-slate-900">{topic.name}: {generated.length} questions</h2><div className="flex flex-wrap gap-2"><button onClick={() => setReport(true)} className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Finish and evaluate</button><button onClick={clearTopic} className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"><X className="h-4 w-4" />Back to all exercises</button></div></div>}
      {topic && report && <SetReport topic={topic.name} questions={generated} results={results} onOpen={(id) => { setReport(false); open(id); }} onClose={() => setReport(false)} onNewSet={() => showTopic(topic.name)} />}
      <div className={`mb-4 flex-wrap gap-2 ${topic ? "hidden" : "flex"}`} role="tablist" aria-label="Exercise types">
        {tabs.map((k) => (
          <button key={k} role="tab" aria-selected={k === kind} onClick={() => { setKind(k); setSelected(null); }}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${k === kind ? "bg-brand-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"}`}>
            {k} <span className="opacity-70">{inKind(k).filter((i) => done.includes(i.id)).length}/{inKind(k).length}</span>
          </button>
        ))}
      </div>
      <div className="mb-5">
        <div className="h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-emerald-500 transition-all" style={{ width: `${(completed / list.length) * 100}%` }} /></div>
        <p className="mt-1 text-xs text-slate-500">{completed} of {list.length} {topic ? "questions solved" : `${kind} exercises completed`} (saved in your browser)</p>
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <ol className="max-h-64 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 lg:max-h-[640px]">
          {list.map((p, n) => (
            <li key={p.id}>
              <button onClick={() => open(p.id)} aria-current={p.id === current.id} className={`flex w-full items-start gap-2 rounded-xl p-3 text-left text-sm ${p.id === current.id ? "bg-brand-50" : "hover:bg-slate-50"}`}>
                {isDone(p.id) ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />}
                <span><span className="block font-medium text-slate-900">{n + 1}. {p.title}</span><span className="text-xs text-slate-500">{p.level}</span></span>
              </button>
            </li>
          ))}
        </ol>
        {current && <Exercise key={current.id} p={current} done={isDone(current.id)} setDone={(v) => setDone(current.id, v)} code={codes[current.id] ?? current.starter ?? ""} setCode={(v) => setCode(current.id, v)} assessed={!!topic} onChecked={(ok) => onChecked(current.id, ok)} onPeek={() => onPeek(current.id)} />}
      </div>
    </div>
  );
}
