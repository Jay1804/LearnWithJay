import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { DataExplorer } from "@/components/projects/DataExplorer";

export const metadata: Metadata = { title: "CSV Data Explorer", description: "Open any CSV file and get column types, missing values, statistics and charts in seconds." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="CSV Data Explorer" subtitle="Open any CSV file and get column types, missing values, statistics and charts in seconds."><Link href="/projects/case-study/pr-explorer" className="text-sm font-semibold text-gold-400 underline">How this was built: problem, tech stack and SDLC →</Link></PageHero>
    <Container className="py-10"><DataExplorer /></Container>
  </>);
}
