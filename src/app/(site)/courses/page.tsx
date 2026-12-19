import type { Metadata } from "next";
import { getCategories, getCourses } from "@/lib/content";
import { nameMap } from "@/lib/content";
import { CourseCard } from "@/components/Cards";
import { PageHero, Section, SampleNote } from "@/components/ui";

export const metadata: Metadata = { title: "Courses", description: "Structured online courses in Data Analytics, Excel, SQL, Python, Power BI, Data Science and Generative & Agentic AI." };

export default async function Page() {
  const [courses, cats] = await Promise.all([getCourses(), getCategories()]);
  const names = nameMap(cats);
  return (<>
    <PageHero eyebrow="Courses" title="Structured courses for real skills" subtitle="Each course includes a curriculum, practical assignments and projects." />
    <Section>
      <div className="mb-6"><SampleNote>Sample courses. Edit titles, curriculum, durations and prices in src/data/courses.ts.</SampleNote></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{courses.map((c) => <CourseCard key={c.slug} c={c} catName={names[c.category]} />)}</div>
    </Section>
  </>);
}
