import type { Metadata } from "next";
import { careerSteps } from "@/data/programs";
import { getPrograms } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";
import { Button, PageHero, Section, SectionHeading, SampleNote, BookButton } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { JobReadyToolkit } from "@/components/JobReadyToolkit";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = { title: "Job-Ready Training", description: "Career-focused programs with real-world projects, portfolio building, resume prep and mock interviews." };

export default async function Page() {
  const programs = await getPrograms();
  return (<>
    <PageHero eyebrow="Job-ready training" title="Practical skills for the job you want" subtitle="Real-world projects, assignments and interview practice, focused on implementation rather than theory." />
    <Section><JobReadyToolkit /></Section>
    <Section className="!pt-0">
      <SectionHeading eyebrow="Guided programs" title="Prefer to learn with guidance?" />
      <div className="mb-6"><SampleNote>Sample program details. Manage programs in the admin panel.</SampleNote></div>
      <div className="grid gap-6 md:grid-cols-2">
        {programs.map((p) => (
          <div key={p.slug} className="rounded-2xl border border-slate-200 bg-white p-7">
            <Icon name={p.icon} className="h-9 w-9 text-brand-600" />
            <h3 className="mt-3 font-display text-xl font-bold text-slate-900">{p.title}</h3>
            <p className="text-sm text-slate-500">{p.duration} · Paid program</p>
            <p className="mt-2 font-display text-2xl font-extrabold text-slate-900">{formatPrice(p.price, siteConfig.currencyLocale) ?? "Contact us for the fee"}</p>
            <p className="mt-3 text-slate-600">{p.summary}</p>
            <ul className="mt-4 space-y-2">{p.highlights.map((h) => <li key={h} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="h-5 w-5 shrink-0 text-brand-600" />{h}</li>)}</ul>
            <div className="mt-5"><Button href={p.enrollUrl || `/contact?type=enrollment&course=${p.slug}`}>{p.enrollUrl ? "Enroll and pay" : "Request enrollment"}</Button></div>
          </div>
        ))}
      </div>
    </Section>
    <Section className="bg-white">
      <SectionHeading eyebrow="What you get" title="Built around getting hired" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {careerSteps.map((s) => (<div key={s.title} className="rounded-2xl bg-slate-50 p-6"><Icon name={s.icon} className="h-7 w-7 text-brand-600" /><h3 className="mt-3 font-display font-bold text-slate-900">{s.title}</h3><p className="mt-1 text-sm text-slate-600">{s.text}</p></div>))}
      </div>
    </Section>
    <Section dark>
      <div className="text-center"><h2 className="font-display text-3xl font-bold">Not sure where to start?</h2><p className="mt-2 text-slate-300">Talk to us one-to-one about the right path for your goals.</p><div className="mt-6"><BookButton /></div></div>
    </Section>
  </>);
}
