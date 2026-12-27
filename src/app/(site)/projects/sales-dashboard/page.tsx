import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { SalesDashboard } from "@/components/projects/SalesDashboard";

export const metadata: Metadata = { title: "Sales Dashboard", description: "Filter sample sales data by region and category and watch revenue, orders and trends update." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="Sales Dashboard" subtitle="Filter sample sales data by region and category and watch revenue, orders and trends update."><Link href="/projects/case-study/pr-sales" className="text-sm font-semibold text-gold-400 underline">How this was built: problem, tech stack and SDLC →</Link></PageHero>
    <Container className="py-10"><SalesDashboard /></Container>
  </>);
}
