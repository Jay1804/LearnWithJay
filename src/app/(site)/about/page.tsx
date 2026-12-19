import type { Metadata } from "next";
import Image from "next/image";
import { about } from "@/data/about";
import { siteConfig } from "@/config/site";
import { Container, PageHero, Section, SectionHeading, SampleNote, SubscribeButton } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "About LearnWithJay, the instructor and the teaching philosophy." };

export default function Page() {
  return (<>
    <PageHero eyebrow="About" title="About LearnWithJay" subtitle="A practical learning platform for data, programming, AI and career growth." />
    <Section>
      <div className="mb-6"><SampleNote>Placeholder biography. Edit src/data/about.ts with your real story.</SampleNote></div>
      <div className="grid items-center gap-10 md:grid-cols-3">
        <Image src="/brand/logo.png" alt="LearnWithJay" width={300} height={300} className="mx-auto h-56 w-56 rounded-full shadow-xl" />
        <div className="md:col-span-2"><h2 className="font-display text-3xl font-bold text-slate-900">{about.instructor.name}</h2><p className="text-brand-600">{about.instructor.title}</p>
          {about.instructor.bio.map((p) => <p key={p} className="mt-3 text-slate-600">{p}</p>)}<div className="mt-5"><SubscribeButton /></div></div>
      </div>
    </Section>
    <Section className="bg-white">
      <SectionHeading eyebrow="Teaching philosophy" title="How we teach" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{about.philosophy.map((p) => <div key={p.title} className="rounded-2xl bg-slate-50 p-6"><h3 className="font-display font-bold text-slate-900">{p.title}</h3><p className="mt-1 text-sm text-slate-600">{p.text}</p></div>)}</div>
    </Section>
    <Container className="py-12 text-center text-sm text-slate-500">{siteConfig.name} · {siteConfig.tagline}</Container>
  </>);
}
