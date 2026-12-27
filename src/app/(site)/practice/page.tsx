import type { Metadata } from "next";
import { getPracticeItems } from "@/lib/content";
import { PageHero, Section } from "@/components/ui";
import { PracticeBrowser } from "@/components/PracticeBrowser";

export const metadata: Metadata = { title: "Practice Zone", description: "SQL challenges, Python exercises, Excel assignments, case studies and Power BI projects." };

export default async function Page() {
  const practiceItems = await getPracticeItems();
  return (<>
    <PageHero eyebrow="Practice Zone" title="Learn by doing" subtitle="Hands-on SQL, Python, Excel, Power BI and business problems. Try the task, check your answer, and use hints when you need them." />
    <Section>
      <p className="mb-6 rounded-xl bg-brand-50 p-4 text-sm text-brand-900">Write and run SQL and Python right here, then press Check answer. For Excel and Power BI, download the practice file and follow the steps.</p>
      <PracticeBrowser items={practiceItems} />
    </Section>
  </>);
}
