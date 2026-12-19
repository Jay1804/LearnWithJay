import type { Metadata } from "next";
import { getCategories } from "@/lib/content";
import { CategoryCard } from "@/components/Cards";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Learning Categories", description: "Data Analytics, Excel, SQL, Python, Power BI, Data Science, Generative AI and Agentic AI learning paths." };

export default async function Page() {
  const categories = await getCategories();
  return (<>
    <PageHero eyebrow="Learn" title="Learning categories" subtitle="Pick a topic and follow a beginner-to-advanced path with videos, notes, practice and projects." />
    <Section><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{categories.map((c) => <CategoryCard key={c.slug} c={c} />)}</div></Section>
  </>);
}
