import Image from "next/image";
import Link from "next/link";
import { BookOpen, Download, PlayCircle, Dumbbell } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCategories, getCourses, getVideos, getResources, getPrograms, getProjects, getFaqs, nameMap } from "@/lib/content";
import { testimonials } from "@/data/testimonials";
import { Button, Container, Section, SectionHeading, SubscribeButton, BookButton, SampleNote } from "@/components/ui";
import { CategoryCard, CourseCard, ResourceCard, VideoCard } from "@/components/Cards";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

const OTHER = "Apps and tools";

export default async function Home() {
  const [categories, courses, videos, resources, programs, projects, faqs] = await Promise.all([getCategories(), getCourses(), getVideos(), getResources(), getPrograms(), getProjects(), getFaqs()]);
  const names = nameMap(categories);
  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden bg-ink-900 text-white">
        <div className="pointer-events-none absolute -left-20 top-0 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl" />
        <Container className="relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <p className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-sm text-gold-400 ring-1 ring-white/10">Data · Programming · AI · Careers</p>
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Learn Today. <span className="text-gold-400">Practice Real Skills.</span> Build Your Career.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Practical Data Analytics, Excel, SQL, Python, Power BI and AI training with free tutorials, hands-on practice and job-ready programs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SubscribeButton />
              <Button href="/courses" variant="primary">Explore courses</Button>
              <Button href="/resources" variant="ghost">Free resources</Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md animate-float">
            <Image src="/brand/logo.png" alt="LearnWithJay logo" width={400} height={400} priority className="mx-auto h-auto w-72 rounded-full shadow-2xl shadow-brand-600/40 ring-4 ring-white/10 sm:w-80" />
          </div>
        </Container>
      </div>

      {/* Pillars */}
      <Section className="!pb-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: PlayCircle, t: "Watch", d: "Free YouTube tutorials by category", h: "/videos" },
            { i: Download, t: "Download", d: "Notes, datasets & practice files", h: "/resources" },
            { i: Dumbbell, t: "Practice", d: "SQL, Python, Excel & case studies", h: "/practice" },
            { i: BookOpen, t: "Get job-ready", d: "Projects, portfolio & interview prep", h: "/job-ready" },
          ].map((p) => (
            <Reveal key={p.t}>
              <a href={p.h} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="rounded-xl bg-brand-50 p-3 text-brand-600"><p.i className="h-6 w-6" /></span>
                <span><span className="block font-display font-bold text-slate-900">{p.t}</span><span className="text-sm text-slate-600">{p.d}</span></span>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading eyebrow="Welcome to LearnWithJay" title="From learning to real-world implementation" subtitle="LearnWithJay helps students, freshers and working professionals build practical technology and data skills. Watch free tutorials, practise on real datasets, build projects and prepare for interviews, all in one place." />
          <ul className="space-y-3">
            {["Free YouTube tutorials & downloadable notes", "Hands-on exercises with real-world datasets", "Structured courses & job-ready training", "Technical interview preparation"].map((t) => (
              <li key={t} className="flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-200"><Icon name="check" className="h-5 w-5 text-brand-600" />{t}</li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Categories */}
      <Section className="bg-white">
        <SectionHeading eyebrow="Learning categories" title="Explore what you want to learn" subtitle="Each category has a beginner-to-advanced path, videos, notes, practice and projects." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{categories.map((c, i) => <Reveal key={c.slug} delay={i * 50}><CategoryCard c={c} /></Reveal>)}</div>
      </Section>

      {/* Videos */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4"><SectionHeading eyebrow="YouTube" title="Featured tutorials" /><Button href="/videos" variant="secondary" className="mb-10">All videos</Button></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{videos.filter((v) => v.featured).slice(0, 3).map((v) => <VideoCard key={v.id} v={v} catName={names[v.category]} />)}</div>
      </Section>

      {/* Courses */}
      <Section className="bg-white">
        <div className="flex flex-wrap items-end justify-between gap-4"><SectionHeading eyebrow="Courses" title="Popular courses" /><Button href="/courses" variant="secondary" className="mb-10">All courses</Button></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{courses.filter((c) => c.featured).map((c) => <CourseCard key={c.slug} c={c} catName={names[c.category]} />)}</div>
      </Section>

      {/* Resources + practice */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4"><SectionHeading eyebrow="Free resources" title="Download and practice" /><Button href="/resources" variant="secondary" className="mb-10">Resource library</Button></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{resources.filter((r) => r.featured).map((r) => <ResourceCard key={r.id} r={r} catName={names[r.category]} />)}</div>
      </Section>

      {/* Projects */}
      <Section dark id="live-projects" className="scroll-mt-16">
        <SectionHeading dark eyebrow="Live Projects" title="Build things that matter" subtitle="Working projects you can open and try right now." />
        {[...new Set(projects.map((p) => p.group || OTHER))].sort((a, b) => Number(a === OTHER) - Number(b === OTHER)).map((group) => (
        <div key={group} className="mt-8 first-of-type:mt-0">
        <h3 className="mb-4 font-display text-xl font-bold text-white">{group}</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter((p) => (p.group || OTHER) === group).map((p) => (
            <article key={p.id} className="flex flex-col rounded-2xl bg-white/10 p-5 ring-1 ring-gold-400/60">
              <p className="text-xs font-semibold uppercase text-gold-400">Live project</p>
              <dl className="mt-2 space-y-3 text-sm text-slate-300">
                <div><dt className="text-xs font-semibold uppercase text-slate-400">Project name</dt><dd className="font-display text-base font-bold text-white">{p.title}</dd></div>
                <div><dt className="text-xs font-semibold uppercase text-slate-400">Purpose of the project</dt><dd>{p.summary}</dd></div>
                {p.why && <div><dt className="text-xs font-semibold uppercase text-slate-400">Why it is built</dt><dd>{p.why}</dd></div>}
              </dl>
              {!!p.stack?.length && <ul aria-label="Tech stack" className="mt-3 flex flex-wrap gap-1">{[...new Set(p.stack.flatMap((x) => x.summary.split(",")).map((t) => t.split("(")[0].trim()))].slice(0, 4).map((t) => <li key={t} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-slate-200">{t}</li>)}</ul>}
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-gold-400 px-3 py-2 text-sm font-semibold text-ink-900 hover:bg-gold-500">Open live ↗</a>
                {p.problem && <Link href={`/projects/case-study/${p.id}`} className="rounded-lg px-3 py-2 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/10">Case study</Link>}
              </div>
            </article>
          ))}
        </div>
        </div>
        ))}
        <div className="mt-8"><Button href="/practice" variant="gold">Open the Practice Zone</Button></div>
      </Section>

      {/* Job ready */}
      <Section>
        <SectionHeading eyebrow="Job-ready training" title="Career-focused programs" />
        <div className="grid gap-5 md:grid-cols-2">
          {programs.map((p) => (
            <div key={p.slug} className="rounded-2xl border border-slate-200 bg-white p-6">
              <Icon name={p.icon} className="h-8 w-8 text-brand-600" />
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-slate-600">{p.summary}</p>
            </div>
          ))}
        </div>
        <div className="mt-6"><Button href="/job-ready">See job-ready programs</Button></div>
      </Section>

      {/* Testimonials: only render real ones */}
      {testimonials.length > 0 && (
        <Section className="bg-white">
          <SectionHeading eyebrow="Student feedback" title="What learners say" />
          <div className="grid gap-5 md:grid-cols-3">{testimonials.map((t) => <figure key={t.name} className="rounded-2xl bg-slate-50 p-6"><blockquote>“{t.quote}”</blockquote><figcaption className="mt-3 text-sm font-semibold">{t.name}, <span className="font-normal text-slate-500">{t.role}</span></figcaption></figure>)}</div>
        </Section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <Section id="faq" className="scroll-mt-16 bg-white">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="max-w-3xl space-y-3">
            {faqs.map((f) => (
              <details key={f.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.question}</summary>
                <p className="mt-2 whitespace-pre-line text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </Section>
      )}

      {/* CTA */}
      <Section>
        <div className="rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-violet-900 p-8 text-center text-white sm:p-14">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">{siteConfig.tagline}</h2>
          <p className="mx-auto mt-3 max-w-xl text-blue-100">Subscribe for free tutorials, or get personal guidance with a one-to-one session.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><SubscribeButton /><BookButton /><Button href="/contact" variant="ghost">Contact us</Button></div>
        </div>
      </Section>
    </>
  );
}
