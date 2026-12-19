import type { Metadata } from "next";
import { getCategories, getResources } from "@/lib/content";
import { PageHero, Section, SampleNote } from "@/components/ui";
import { ResourceLibrary } from "@/components/ResourceLibrary";

export const metadata: Metadata = { title: "Free Resources", description: "Free PDF notes, Excel workbooks, SQL datasets, Python notebooks, Power BI files and assignments." };

export default async function Page() {
  const [resources, categories] = await Promise.all([getResources(), getCategories()]);
  return (<>
    <PageHero eyebrow="Free resources" title="Notes, datasets & practice files" subtitle="Search and filter the library. Everything here is free to download." />
    <Section>
      <div className="mb-6"><SampleNote>Datasets, SQL and Python starters are real downloads. Items marked &ldquo;Coming soon&rdquo; need a file path in src/data/resources.ts.</SampleNote></div>
      <ResourceLibrary resources={resources} categories={categories} />
    </Section>
  </>);
}
