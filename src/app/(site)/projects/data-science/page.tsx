import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { WineProject } from "@/components/projects/WineProject";

export const metadata: Metadata = { title: "Wine Classification Model", description: "Predict a wine's cultivar from its chemistry, with a model you can try." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="Wine Classification Model" subtitle="Predict a wine's cultivar from its chemistry, with a model you can try."><Link href="/projects/case-study/pr-ds" className="text-sm font-semibold text-gold-400 underline">How this was built: problem, tech stack and SDLC →</Link></PageHero>
    <Container className="py-10"><WineProject /></Container>
  </>);
}
