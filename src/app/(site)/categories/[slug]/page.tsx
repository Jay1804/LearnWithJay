import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getCategory, getCourses, getVideos, getResources, getPracticeItems } from "@/lib/content";
import { Badge, Button, PageHero, Section, SectionHeading, levelTone } from "@/components/ui";
import { CourseCard, ResourceCard, VideoCard } from "@/components/Cards";

export async function generateStaticParams() { return (await getCategories()).map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await getCategory((await params).slug);
  return c ? { title: c.name, description: c.description } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const cat = await getCategory((await params).slug);
  if (!cat) notFound();
  const [videos, courses, resources, practiceItems] = await Promise.all([getVideos(), getCourses(), getResources(), getPracticeItems()]);
  const cv = videos.filter((v) => v.category === cat.slug);
  const cc = courses.filter((c) => c.category === cat.slug);
  const cr = resources.filter((r) => r.category === cat.slug);
  const cp = practiceItems.filter((p) => p.category === cat.slug);
  return (<>
    <PageHero eyebrow="Learning category" title={cat.name} subtitle={cat.description} />
    <Section>
      <SectionHeading title="Learning path" subtitle="Follow the levels in order, or jump to where you are." />
      <div className="grid gap-5 md:grid-cols-3">
        {cat.path.map((p, i) => (
          <div key={p.level} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-3 flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span><Badge tone={levelTone(p.level)}>{p.level}</Badge></div>
            <h3 className="font-display font-bold text-slate-900">{p.title}</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-600">{p.topics.map((t) => <li key={t}>• {t}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
    <Section className="bg-white">
      <SectionHeading title="Video tutorials" />
      {cv.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{cv.map((v) => <VideoCard key={v.id} v={v} catName={cat.name} />)}</div> : <p className="text-slate-500">Videos coming soon.</p>}
    </Section>
    <Section>
      <SectionHeading title="Recommended courses" />
      {cc.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{cc.map((c) => <CourseCard key={c.slug} c={c} catName={cat.name} />)}</div> : <p className="text-slate-500">Courses for this topic are coming soon. <Link className="text-brand-600 underline" href="/courses">Browse all courses</Link>.</p>}
    </Section>
    <Section className="bg-white">
      <SectionHeading title="Notes & downloads" />
      {cr.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{cr.map((r) => <ResourceCard key={r.id} r={r} catName={cat.name} />)}</div> : <p className="text-slate-500">Resources coming soon.</p>}
    </Section>
    <Section>
      <SectionHeading title="Practice exercises" />
      {cp.length ? <ul className="grid gap-3 sm:grid-cols-2">{cp.map((p) => <li key={p.id} className="flex items-center justify-between rounded-xl bg-white p-4 ring-1 ring-slate-200"><span className="font-medium">{p.title}</span><Badge tone={levelTone(p.level)}>{p.level}</Badge></li>)}</ul> : <p className="text-slate-500">Exercises coming soon.</p>}
      <div className="mt-5"><Button href="/practice">Open Practice Zone</Button></div>
    </Section>
    <Section dark>
      <SectionHeading dark title="Real-world projects" />
      <div className="grid gap-4 sm:grid-cols-2">{cat.projects.map((p) => <div key={p.title} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10"><h3 className="font-display font-bold">{p.title}</h3><p className="mt-1 text-sm text-slate-300">{p.summary}</p></div>)}</div>
    </Section>
  </>);
}
