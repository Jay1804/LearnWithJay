import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container, PageHero, SampleNote } from "@/components/ui";
import { getCourses, getPrograms } from "@/lib/content";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/Footer";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with LearnWithJay for questions, enrollment or collaboration." };

export default async function Page({ searchParams }: { searchParams: Promise<{ type?: string; course?: string }> }) {
  const sp = await searchParams;
  // enrolment requests can be for a course or a job-ready program
  const courses = [...await getCourses(), ...await getPrograms()].map((c) => ({ slug: c.slug, title: c.title }));
  const type = ["general", "enrollment", "one-on-one", "collaboration"].includes(sp.type ?? "") ? sp.type! : "general";
  return (<>
    <PageHero eyebrow="Contact" title="Get in touch" subtitle="Questions, enrollment requests or collaborations. We'd love to hear from you." />
    <Container className="grid gap-10 py-12 lg:grid-cols-3">
      <div className="lg:col-span-2"><ContactForm key={type + (sp.course ?? "")} defaultType={type} defaultCourse={sp.course ?? ""} courses={courses} /></div>
      <aside className="space-y-6">
        <div className="rounded-2xl bg-ink-900 p-6 text-white">
          <h2 className="font-display text-lg font-bold">Email</h2>
          {siteConfig.contact.email ? <a href={`mailto:${siteConfig.contact.email}`} className="mt-2 flex items-center gap-2 text-brand-300 hover:underline"><Mail className="h-4 w-4" />{siteConfig.contact.email}</a> : <p className="mt-2 text-sm text-slate-400">Not configured yet. Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local.</p>}
          <h2 className="mb-3 mt-6 font-display text-lg font-bold">Follow</h2>
          <SocialLinks />
        </div>
        <SampleNote>Contact details come from environment variables; nothing is invented.</SampleNote>
      </aside>
    </Container>
  </>);
}
