import type { Metadata } from "next";
import { getPracticeItems } from "@/lib/content";
import { PageHero, Section } from "@/components/ui";
import { PracticeBrowser } from "@/components/PracticeBrowser";

export const metadata: Metadata = { title: "Practice Zone", description: "SQL challenges, Python exercises, Excel assignments, case studies and Power BI projects." };

export default async function Page() {
  const practiceItems = await getPracticeItems();
  return (<>
    <PageHero eyebrow="Practice Zone" title="Learn by doing" subtitle="Hands-on SQL, Python, Excel, Power BI and business problems. Download datasets, try the task, then check hints and solutions." />
    <Section>
      <p className="mb-6 rounded-xl bg-brand-50 p-4 text-sm text-brand-900">Run your solution in your own SQL tool, Python environment or Excel. In-browser code execution and automatic grading are planned for a later phase.</p>
      <PracticeBrowser items={practiceItems} />
    </Section>
  </>);
}
