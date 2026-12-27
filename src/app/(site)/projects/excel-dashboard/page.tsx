import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { ExcelProject } from "@/components/projects/ExcelProject";

export const metadata: Metadata = { title: "Excel Sales Dashboard", description: "A formula-driven workbook with a region selector, KPIs, tables and charts." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="Excel Sales Dashboard" subtitle="A formula-driven workbook with a region selector, KPIs, tables and charts."><Link href="/projects/case-study/pr-excel" className="text-sm font-semibold text-gold-400 underline">How this was built: problem, tech stack and SDLC →</Link></PageHero>
    <Container className="py-10"><ExcelProject /></Container>
  </>);
}
