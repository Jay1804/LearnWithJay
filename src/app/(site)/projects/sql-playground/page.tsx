import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { SqlPlayground } from "@/components/projects/SqlPlayground";

export const metadata: Metadata = { title: "SQL Playground", description: "Write any SQL query against sample business tables and see the result at once." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="SQL Playground" subtitle="Write any SQL query against sample business tables and see the result at once."><Link href="/projects/case-study/pr-sql" className="text-sm font-semibold text-gold-400 underline">How this was built: problem, tech stack and SDLC →</Link></PageHero>
    <Container className="py-10"><SqlPlayground /></Container>
  </>);
}
