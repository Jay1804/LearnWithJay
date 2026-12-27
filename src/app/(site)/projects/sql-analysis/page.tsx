import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { SqlProject } from "@/components/projects/SqlProject";

export const metadata: Metadata = { title: "SQL Sales Analysis", description: "Seven business questions, answered with queries you can run." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="SQL Sales Analysis" subtitle="Seven business questions, answered with queries you can run."><Link href="/projects/case-study/pr-sqlproj" className="text-sm font-semibold text-gold-400 underline">How this was built: problem, tech stack and SDLC →</Link></PageHero>
    <Container className="py-10"><SqlProject /></Container>
  </>);
}
