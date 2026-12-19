import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, MonitorPlay, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCourses, getCourse, getCategory } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { Badge, Button, Container, PageHero, SampleNote, levelTone } from "@/components/ui";

export async function generateStaticParams() { return (await getCourses()).map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await getCourse((await params).slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getCourse((await params).slug);
  if (!c) notFound();
  const cat = await getCategory(c.category);
  const price = formatPrice(c.price, siteConfig.currencyLocale);
  const enroll = c.enrollUrl ?? `/contact?type=enrollment&course=${c.slug}`;
  const jsonLd = { "@context": "https://schema.org", "@type": "Course", name: c.title, description: c.summary, provider: { "@type": "Organization", name: siteConfig.name } };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageHero eyebrow={cat?.name ?? c.category} title={c.title} subtitle={c.summary}>
      <div className="flex flex-wrap items-center gap-3"><Badge tone={levelTone(c.level)}>{c.level}</Badge><span className="inline-flex items-center gap-1 text-sm text-slate-300"><Clock className="h-4 w-4" />{c.duration}</span><span className="inline-flex items-center gap-1 text-sm text-slate-300"><MonitorPlay className="h-4 w-4" />{c.format}</span></div>
    </PageHero>
    <Container className="grid gap-10 py-12 lg:grid-cols-3">
      <div className="space-y-10 lg:col-span-2">
        <SampleNote>Sample course outline. Replace with your real curriculum in src/data/courses.ts.</SampleNote>
        <section><h2 className="font-display text-2xl font-bold text-slate-900">About this course</h2><p className="mt-2 text-slate-600">{c.description}</p></section>
        <section><h2 className="font-display text-2xl font-bold text-slate-900">What you&apos;ll learn</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">{c.outcomes.map((o) => <li key={o} className="flex gap-2 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />{o}</li>)}</ul></section>
        <section><h2 className="font-display text-2xl font-bold text-slate-900">Curriculum</h2>
          <div className="mt-3 space-y-3">{c.curriculum.map((m) => (
            <details key={m.title} className="group rounded-xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-slate-900">{m.title}</summary><ul className="mt-2 space-y-1 text-sm text-slate-600">{m.lessons.map((l) => <li key={l}>• {l}</li>)}</ul></details>
          ))}</div></section>
        <section className="grid gap-6 sm:grid-cols-2">
          <div><h2 className="font-display text-xl font-bold text-slate-900">Practical assignments</h2><ul className="mt-2 space-y-1 text-slate-600">{c.assignments.map((a) => <li key={a}>• {a}</li>)}</ul></div>
          <div><h2 className="font-display text-xl font-bold text-slate-900">Projects</h2><ul className="mt-2 space-y-1 text-slate-600">{c.projects.map((a) => <li key={a}>• {a}</li>)}</ul></div>
        </section>
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
          <p className="text-sm text-slate-500">Course fee</p>
          <p className="font-display text-3xl font-extrabold text-slate-900">{price ?? "Coming soon"}</p>
          <div className="mt-5 flex flex-col gap-3">
            <Button href={enroll}>Enroll / request enrollment</Button>
            <Button href="/book-1on1" variant="secondary">Book a 1-on-1 to discuss</Button>
          </div>
          <p className="mt-4 text-xs text-slate-500">Online payments and student accounts arrive in a later phase. For now, enrollment requests go to the team.</p>
        </div>
      </aside>
    </Container>
  </>);
}
