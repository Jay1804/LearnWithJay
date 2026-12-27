import type { Metadata } from "next";
import { getCategories, getInterviewQuestions, getResources } from "@/lib/content";
import { PageHero, Section, SectionHeading, Button } from "@/components/ui";
import { InterviewBrowser } from "@/components/InterviewBrowser";
import { ResourceCard } from "@/components/Cards";

export const metadata: Metadata = { title: "Interview Preparation", description: "SQL, Python, Excel, Power BI, Data Science, GenAI and scenario-based interview questions with answers." };

export default async function Page() {
  const [interviewQuestions, resources, categories] = await Promise.all([getInterviewQuestions(), getResources(), getCategories()]);
  const pdfs = resources.filter((r) => r.type === "Interview PDF");
  return (<>
    <PageHero eyebrow="Interview prep" title="Prepare for technical interviews" subtitle="Questions by topic and difficulty, with answers and real-world scenarios." />
    <Section>
      <InterviewBrowser questions={interviewQuestions} categories={categories} />
      {pdfs.length > 0 && <div className="mt-14"><SectionHeading title="More interview resources" /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{pdfs.map((r) => <ResourceCard key={r.id} r={r} catName={categories.find((c) => c.slug === r.category)?.name} />)}</div></div>}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink-900 p-6 text-white"><div><h3 className="font-display text-xl font-bold">Want a mock interview?</h3><p className="text-slate-300">Practise with feedback in a one-to-one session.</p></div><Button href="/book-1on1" variant="gold">Book a 1-on-1</Button></div>
    </Section>
  </>);
}
