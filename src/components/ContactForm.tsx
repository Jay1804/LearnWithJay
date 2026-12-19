"use client";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

const types = [
  { v: "general", l: "General inquiry" }, { v: "enrollment", l: "Course enrollment request" },
  { v: "one-on-one", l: "Book a 1-on-1 session" }, { v: "collaboration", l: "Collaboration" },
];

export function ContactForm({ defaultType = "general", defaultCourse = "", courses = [] }: { defaultType?: string; defaultCourse?: string; courses?: { slug: string; title: string }[] }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const [type, setType] = useState(defaultType);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending"); setErr("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setState("done");
    } catch (e) { setErr((e as Error).message); setState("error"); }
  }

  if (state === "done") return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center" role="status">
      <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
      <h3 className="mt-3 font-display text-xl font-bold text-slate-900">Thanks, your message was received</h3>
      <p className="mt-1 text-slate-600">We&apos;ll get back to you soon.</p>
    </div>
  );
  const input = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200";
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden /> {/* honeypot */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">Name<input name="name" required maxLength={100} className={`${input} mt-1`} /></label>
        <label className="block text-sm font-medium text-slate-700">Email<input name="email" type="email" required maxLength={150} className={`${input} mt-1`} /></label>
      </div>
      <label className="block text-sm font-medium text-slate-700">I&apos;m interested in
        <select name="type" value={type} onChange={(e) => setType(e.target.value)} className={`${input} mt-1`}>{types.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}</select>
      </label>
      {type === "enrollment" && (
        <label className="block text-sm font-medium text-slate-700">Course
          <select name="course" defaultValue={defaultCourse} className={`${input} mt-1`}><option value="">Select a course</option>{courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}</select>
        </label>
      )}
      {type === "one-on-one" && <label className="block text-sm font-medium text-slate-700">Preferred date / time & topic<input name="preferred" maxLength={200} placeholder="e.g. weekday evenings, SQL interview prep" className={`${input} mt-1`} /></label>}
      <label className="block text-sm font-medium text-slate-700">Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} className={`${input} mt-1`} /></label>
      {state === "error" && <p className="text-sm text-red-600" role="alert">{err}</p>}
      <button disabled={state === "sending"} className="w-full rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
