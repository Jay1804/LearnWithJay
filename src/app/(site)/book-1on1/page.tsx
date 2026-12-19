import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Button, Container, PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: "Book a 1-on-1 Session", description: "Book a personal one-to-one session for career guidance, mock interviews, doubt clearing or learning-path planning." };

const topics = [
  { i: "target", t: "Career guidance", d: "Plan your path into data, analytics or AI roles." },
  { i: "mic", t: "Mock interview", d: "Practice technical and behavioural rounds with feedback." },
  { i: "code", t: "Doubt clearing", d: "Get unstuck on SQL, Python, Excel, Power BI or ML." },
  { i: "folder", t: "Project & portfolio review", d: "Improve projects before you show them to recruiters." },
];

export default async function Page() {
  return (<>
    <PageHero eyebrow="1-on-1" title="Book a 1-on-1 session" subtitle="Personal guidance tailored to your goals. Choose a topic and request a slot." />
    <Container className="grid gap-10 py-12 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">What can we work on?</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">{topics.map((t) => <div key={t.t} className="rounded-2xl border border-slate-200 bg-white p-5"><Icon name={t.i} className="h-6 w-6 text-brand-600" /><h3 className="mt-2 font-semibold text-slate-900">{t.t}</h3><p className="text-sm text-slate-600">{t.d}</p></div>)}</div>
        {siteConfig.bookingUrl && <div className="mt-6 rounded-2xl bg-brand-50 p-5"><p className="mb-3 text-sm text-brand-900">Prefer to pick a slot directly?</p><Button href={siteConfig.bookingUrl}>Open booking calendar</Button></div>}
        <p className="mt-6 text-sm text-slate-500">Session duration and pricing are set by the instructor; you&apos;ll receive details after your request.</p>
      </div>
      <ContactForm defaultType="one-on-one" />
    </Container>
  </>);
}
