/**
 * Schema for every admin-managed collection. Drives BOTH the admin forms and server-side validation,
 * so adding a field here is all that's needed to make it editable.
 * Shared by client and server: keep it free of server-only imports.
 */
export type FieldType = "text" | "textarea" | "select" | "number" | "boolean" | "lines" | "modules" | "pairs" | "json" | "price" | "category" | "topic" | "file" | "date" | "url";

export interface Field {
  key: string; label: string; type: FieldType;
  options?: string[]; required?: boolean; help?: string; max?: number; placeholder?: string;
}

export interface CollectionDef {
  name: string;          // storage name + URL segment
  label: string;         // plural label
  singular: string;
  keyField: "slug" | "id";
  titleKey: string;
  subtitleKey?: string;
  idPrefix?: string;     // for auto-generated ids
  fields: Field[];
  /** Public paths to revalidate after a change */
  paths: string[];
}

const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const T = (key: string, label: string, extra: Partial<Field> = {}): Field => ({ key, label, type: "text", ...extra });

export const collections: CollectionDef[] = [
  {
    name: "courses", label: "Courses", singular: "course", keyField: "slug", titleKey: "title", subtitleKey: "level", paths: ["/", "/courses", "/categories"],
    fields: [
      T("title", "Title", { required: true, max: 120 }),
      { key: "category", label: "Category", type: "category", required: true },
      { key: "level", label: "Level", type: "select", options: LEVELS, required: true },
      T("summary", "Short summary", { required: true, max: 300 }),
      { key: "description", label: "Description", type: "textarea", required: true, max: 3000 },
      T("duration", "Duration", { required: true, max: 60, placeholder: "e.g. 8 weeks" }),
      T("format", "Format", { required: true, max: 80, placeholder: "e.g. Live + recorded" }),
      { key: "price", label: "Price", type: "price", help: "Leave the amount empty to show “Contact for price”." },
      T("enrollUrl", "External enrollment / payment URL", { help: "Optional (Razorpay, Stripe, Google Form…). Empty = enrollment request form.", max: 500 }),
      { key: "featured", label: "Feature on homepage", type: "boolean" },
      { key: "outcomes", label: "Learning outcomes", type: "lines", help: "One per line." },
      { key: "curriculum", label: "Curriculum", type: "modules", help: "Module title on its own line, lessons below starting with “- ”." },
      { key: "assignments", label: "Practical assignments", type: "lines" },
      { key: "projects", label: "Projects", type: "lines" },
    ],
  },
  {
    name: "categories", label: "Learning categories", singular: "category", keyField: "slug", titleKey: "name", subtitleKey: "tagline", paths: ["/", "/categories"],
    fields: [
      T("name", "Name", { required: true, max: 80 }),
      T("icon", "Icon", { required: true, help: "One of: chart, sheet, database, code, pie, brain, sparkles, bot." }),
      T("accent", "Gradient classes", { required: true, help: "Tailwind, e.g. from-blue-500 to-cyan-400", max: 80 }),
      T("tagline", "Tagline", { required: true, max: 150 }),
      { key: "description", label: "Description", type: "textarea", required: true, max: 1500 },
      { key: "path", label: "Learning path (JSON)", type: "json", help: "[{ level, title, topics[] }]" },
      { key: "projects", label: "Projects", type: "pairs", help: "One per line: Title | Summary" },
    ],
  },
  {
    name: "videos", label: "YouTube videos", singular: "video", keyField: "id", idPrefix: "v", titleKey: "title", subtitleKey: "category", paths: ["/", "/videos", "/categories"],
    fields: [
      T("title", "Title", { required: true, max: 150 }),
      { key: "category", label: "Category", type: "category", required: true },
      { key: "description", label: "Description", type: "textarea", max: 800 },
      T("youtubeId", "YouTube video ID", { help: "The part after v= in the video URL (11 characters).", max: 11, placeholder: "dQw4w9WgXcQ" }),
      { key: "publishedAt", label: "Published date", type: "date", required: true },
      { key: "featured", label: "Feature on homepage", type: "boolean" },
      { key: "popular", label: "Mark as popular", type: "boolean" },
    ],
  },
  {
    name: "resources", label: "Free resources", singular: "resource", keyField: "id", idPrefix: "r", titleKey: "title", subtitleKey: "type", paths: ["/", "/resources", "/categories", "/interview-prep"],
    fields: [
      T("title", "Title", { required: true, max: 150 }),
      { key: "category", label: "Category", type: "category", required: true },
      { key: "type", label: "Type", type: "select", required: true, options: ["PDF Notes", "Excel", "SQL Dataset", "Python Notebook", "Power BI", "Interview PDF", "Assignment", "Cheat Sheet", "Handbook", "Exercise File", "GitHub", "Online Guide"] },
      { key: "description", label: "Description", type: "textarea", required: true, max: 500 },
      { key: "file", label: "File", type: "file", help: "Upload a file or paste a URL. Items without a file are hidden from visitors." },
      T("format", "Format label", { required: true, max: 12, placeholder: "PDF, CSV, XLSX…" }),
      { key: "level", label: "Level", type: "select", options: LEVELS, required: true },
      { key: "featured", label: "Feature on homepage", type: "boolean" },
    ],
  },
  {
    name: "practice", label: "Practice exercises", singular: "exercise", keyField: "id", idPrefix: "p", titleKey: "title", subtitleKey: "kind", paths: ["/", "/practice", "/categories"],
    fields: [
      T("title", "Title", { required: true, max: 150 }),
      { key: "kind", label: "Kind", type: "select", required: true, options: ["SQL", "Python", "Excel", "Case Study", "Power BI", "Business Problem"] },
      { key: "category", label: "Category", type: "category", required: true },
      { key: "level", label: "Level", type: "select", options: LEVELS, required: true },
      { key: "scenario", label: "Scenario", type: "textarea", required: true, max: 800 },
      { key: "task", label: "Task", type: "textarea", required: true, max: 1500 },
      { key: "steps", label: "Steps", type: "lines", help: "Optional numbered instructions, one per line." },
      { key: "hints", label: "Hints", type: "lines", help: "One per line, easiest first." },
      { key: "tests", label: "Python check (assert lines)", type: "textarea", max: 4000, help: "Python only. SQL answers are checked against the solution." },
      T("videoId", "Related YouTube video ID", { max: 11 }),
      { key: "starter", label: "Starter code", type: "textarea", max: 4000 },
      { key: "solution", label: "Solution", type: "textarea", max: 6000 },
      T("solutionLang", "Solution language", { max: 20, placeholder: "sql, python, excel" }),
      { key: "datasetFile", label: "Dataset file", type: "file" },
    ],
  },
  {
    name: "interview", label: "Interview questions", singular: "question", keyField: "id", idPrefix: "i", titleKey: "question", subtitleKey: "difficulty", paths: ["/interview-prep"],
    fields: [
      { key: "question", label: "Question", type: "textarea", required: true, max: 500 },
      { key: "answer", label: "Answer", type: "textarea", required: true, max: 4000 },
      { key: "topic", label: "Topic", type: "topic", required: true },
      { key: "difficulty", label: "Difficulty", type: "select", options: LEVELS, required: true },
      { key: "tags", label: "Tags", type: "lines", help: "One per line." },
    ],
  },
  {
    name: "projects", label: "Live Projects", singular: "live project", keyField: "id", idPrefix: "pr", titleKey: "title", subtitleKey: "url", paths: ["/"],
    fields: [
      T("title", "Project name", { required: true, max: 120 }),
      { key: "summary", label: "Purpose of the project", type: "textarea", required: true, max: 300 },
      { key: "why", label: "Why it is built", type: "textarea", required: true, max: 500 },
      { key: "url", label: "Project link", type: "url", required: true, max: 500, placeholder: "https://…", help: "Full address, starting with http:// or https://." },
      T("group", "Group heading", { max: 60, placeholder: "e.g. Data analysis and data science" }),
      { key: "problem", label: "Case study: real-world problem", type: "textarea", max: 1500, help: "Filling this in adds a case study page for the project." },
      { key: "solution", label: "Case study: solution", type: "textarea", max: 1500 },
      { key: "features", label: "Key features", type: "lines", help: "One per line." },
      { key: "stack", label: "Tech stack", type: "pairs", help: "One per line: Layer | Technologies" },
      { key: "architecture", label: "How it works", type: "lines", help: "One step per line, in order." },
      { key: "sdlc", label: "SDLC", type: "pairs", help: "One per line: Phase | What was done" },
      { key: "improvements", label: "Next improvements", type: "lines" },
    ],
  },
  {
    name: "faqs", label: "FAQs", singular: "question", keyField: "id", idPrefix: "f", titleKey: "question", paths: ["/"],
    fields: [
      T("question", "Question", { required: true, max: 200 }),
      { key: "answer", label: "Answer", type: "textarea", required: true, max: 1500 },
    ],
  },
  {
    name: "programs", label: "Job-ready programs", singular: "program", keyField: "slug", titleKey: "title", subtitleKey: "duration", paths: ["/", "/job-ready"],
    fields: [
      T("title", "Title", { required: true, max: 120 }),
      T("duration", "Duration", { required: true, max: 60 }),
      T("icon", "Icon", { required: true, help: "e.g. briefcase, target, layers" }),
      { key: "summary", label: "Summary", type: "textarea", required: true, max: 600 },
      { key: "highlights", label: "Highlights", type: "lines" },
      { key: "price", label: "Fee", type: "price", help: "Leave the amount empty to show “Contact us for the fee”." },
      { key: "enrollUrl", label: "Payment link", type: "url", max: 500, placeholder: "https://rzp.io/…", help: "Your Razorpay or Stripe payment page. Empty = students send an enrolment request." },
    ],
  },
];

export const getDef = (name: string) => collections.find((c) => c.name === name);
export const SCENARIO_TOPIC = "scenario";

// ---- text <-> structure helpers (used by forms) ----
export type Modules = { title: string; lessons: string[] }[];
export function modulesToText(m: Modules = []) { return m.map((x) => [x.title, ...x.lessons.map((l) => `- ${l}`)].join("\n")).join("\n\n"); }
export function textToModules(t: string): Modules {
  return t.split(/\n\s*\n/).map((b) => b.split("\n").map((l) => l.trim()).filter(Boolean)).filter((b) => b.length)
    .map((b) => ({ title: b[0].replace(/^-\s*/, ""), lessons: b.slice(1).map((l) => l.replace(/^-\s*/, "")) }));
}
export type Pairs = { title: string; summary: string }[];
export const pairsToText = (p: Pairs = []) => p.map((x) => `${x.title} | ${x.summary}`).join("\n");
export const textToPairs = (t: string): Pairs => t.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const [a, ...r] = l.split("|"); return { title: a.trim(), summary: r.join("|").trim() }; });
export const linesToArray = (t: string) => t.split("\n").map((l) => l.trim()).filter(Boolean);

// ---- server-side validation: only schema keys survive; everything is coerced and length-limited ----
export function validate(def: CollectionDef, input: Record<string, unknown>, categorySlugs: string[]): { value?: Record<string, unknown>; error?: string } {
  const out: Record<string, unknown> = {};
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  for (const f of def.fields) {
    const raw = input[f.key];
    const max = f.max ?? 300;
    let v: unknown;
    switch (f.type) {
      case "text": case "textarea": case "date": v = str(raw, f.type === "textarea" ? (f.max ?? 3000) : max); break;
      case "url": v = str(raw, max); if (v && !/^https?:\/\/\S+$/i.test(v as string)) return { error: `${f.label}: must be a full http(s) URL.` }; break;
      case "file": v = str(raw, 500); if (v && !/^(\/(downloads|files)\/[\w.\- ()]+|https?:\/\/\S+)$/.test(v as string)) return { error: `${f.label}: must be an uploaded file or a full http(s) URL.` }; break;
      case "select": v = str(raw, 60); if (v && !f.options!.includes(v as string)) return { error: `${f.label}: invalid choice.` }; break;
      case "category": v = str(raw, 80); if (!categorySlugs.includes(v as string)) return { error: `${f.label}: unknown category.` }; break;
      case "topic": v = str(raw, 80); if (v !== SCENARIO_TOPIC && !categorySlugs.includes(v as string)) return { error: `${f.label}: unknown topic.` }; break;
      case "boolean": v = raw === true; break;
      case "number": v = Number(raw) || 0; break;
      case "lines": v = Array.isArray(raw) ? raw.filter((x) => typeof x === "string").map((x) => x.trim().slice(0, 500)).filter(Boolean).slice(0, 100) : []; break;
      case "modules": {
        if (!Array.isArray(raw)) { v = []; break; }
        v = raw.slice(0, 40).map((m: any) => ({ title: str(m?.title, 150), lessons: Array.isArray(m?.lessons) ? m.lessons.map((l: unknown) => str(l, 200)).filter(Boolean).slice(0, 60) : [] })).filter((m) => m.title);
        break;
      }
      case "pairs": v = Array.isArray(raw) ? raw.slice(0, 30).map((p: any) => ({ title: str(p?.title, 150), summary: str(p?.summary, 400) })).filter((p) => p.title) : []; break;
      case "json": {
        if (!Array.isArray(raw)) return { error: `${f.label}: must be a JSON list.` };
        v = raw.slice(0, 10).map((p: any) => ({ level: str(p?.level, 20), title: str(p?.title, 150), topics: Array.isArray(p?.topics) ? p.topics.map((t: unknown) => str(t, 150)).filter(Boolean).slice(0, 30) : [] }));
        if ((v as any[]).some((p) => !LEVELS.includes(p.level) || !p.title)) return { error: `${f.label}: each item needs a valid level (Beginner/Intermediate/Advanced) and a title.` };
        break;
      }
      case "price": {
        const a = raw as { amount?: unknown; currency?: unknown; originalAmount?: unknown } | null;
        if (!a || a.amount === "" || a.amount == null) { v = null; break; }
        const amount = Number(a.amount); const currency = str(a.currency, 3).toUpperCase();
        if (!(amount >= 0) || !/^[A-Z]{3}$/.test(currency)) return { error: "Price: enter a valid amount and a 3-letter currency code (e.g. INR)." };
        v = { amount, currency, ...(a.originalAmount ? { originalAmount: Number(a.originalAmount) } : {}) };
        break;
      }
    }
    if (f.required && (v === "" || v == null)) return { error: `${f.label} is required.` };
    if (f.key === "youtubeId" && v && !/^[\w-]{11}$/.test(v as string)) return { error: "YouTube video ID must be 11 characters (letters, numbers, - and _)." };
    if (f.key === "publishedAt" && v && !/^\d{4}-\d{2}-\d{2}$/.test(v as string)) return { error: "Published date must be YYYY-MM-DD." };
    // optional empties are dropped, so optional fields don't clutter stored JSON
    if (v === "" && !f.required) continue;
    out[f.key] = v;
  }
  return { value: out };
}
