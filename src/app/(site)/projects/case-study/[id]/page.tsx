import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { getProjects } from "@/lib/content";
import { Button, Container, PageHero } from "@/components/ui";

type Props = { params: Promise<{ id: string }> };
const find = async ({ params }: Props) => { const { id } = await params; return (await getProjects()).find((p) => p.id === id && p.problem); };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  return p ? { title: `${p.title}: case study`, description: p.summary } : {};
}

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section><h2 className="mb-3 font-display text-2xl font-bold text-slate-900">{title}</h2>{children}</section>
);

export default async function Page(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  const card = "rounded-2xl border border-slate-200 bg-white p-5";
  return (<>
    <PageHero eyebrow="Project case study" title={p.title} subtitle={p.summary}>
      <div className="flex flex-wrap gap-3"><Button href={p.url} variant="gold" external>Open live project ↗</Button><Button href="/#live-projects" variant="ghost">All projects</Button></div>
    </PageHero>
    <Container className="max-w-5xl space-y-12 py-12">
      <div className="grid gap-5 md:grid-cols-2">
        <div className={card}><h2 className="font-display text-xl font-bold text-slate-900">The real-world problem</h2><p className="mt-2 text-slate-600">{p.problem}</p></div>
        {p.solution && <div className={`${card} border-emerald-300 bg-emerald-50`}><h2 className="font-display text-xl font-bold text-slate-900">The solution</h2><p className="mt-2 text-slate-700">{p.solution}</p></div>}
      </div>
      {!!p.features?.length && <Part title="Key features"><ul className="grid gap-2 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="flex gap-2 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />{f}</li>)}</ul></Part>}
      {!!p.stack?.length && <Part title="Tech stack"><dl className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">{p.stack.map((s) => <div key={s.title} className="grid gap-1 p-4 sm:grid-cols-[180px_1fr]"><dt className="font-semibold text-slate-900">{s.title}</dt><dd className="text-slate-600">{s.summary}</dd></div>)}</dl></Part>}
      {!!p.architecture?.length && <Part title="How it works"><ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{p.architecture.map((step, i) => <li key={step} className={card}><span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span><p className="mt-3 text-sm text-slate-700">{step}</p></li>)}</ol></Part>}
      {!!p.sdlc?.length && <Part title="Software development life cycle (SDLC)"><ol className="space-y-4 border-l-2 border-brand-200 pl-6">{p.sdlc.map((s) => <li key={s.title} className="relative"><span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-brand-600" /><h3 className="font-semibold text-slate-900">{s.title}</h3><p className="text-slate-600">{s.summary}</p></li>)}</ol></Part>}
      {!!p.improvements?.length && <Part title="What comes next"><ul className="list-disc space-y-1 pl-5 text-slate-700">{p.improvements.map((x) => <li key={x}>{x}</li>)}</ul></Part>}
      <p className="text-sm text-slate-500">Want to build something like this? <Link href="/book-1on1" className="font-semibold text-brand-700 underline">Book a 1-on-1 session</Link>.</p>
    </Container>
  </>);
}
