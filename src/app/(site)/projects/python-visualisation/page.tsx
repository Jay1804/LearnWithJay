import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { PythonProject } from "@/components/projects/PythonProject";

export const metadata: Metadata = { title: "Python Sales Visualisation", description: "Five charts, what each one shows and what to do about it." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="Python Sales Visualisation" subtitle="Five charts, what each one shows and what to do about it."><Link href="/projects/case-study/pr-pyviz" className="text-sm font-semibold text-gold-400 underline">How this was built: problem, tech stack and SDLC →</Link></PageHero>
    <Container className="py-10"><PythonProject /></Container>
  </>);
}
