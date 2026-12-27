import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { SalesDashboard } from "@/components/projects/SalesDashboard";

export const metadata: Metadata = { title: "Sales Dashboard", description: "Filter sample sales data by region and category and watch revenue, orders and trends update." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="Sales Dashboard" subtitle="Filter sample sales data by region and category and watch revenue, orders and trends update." />
    <Container className="py-10"><SalesDashboard /></Container>
  </>);
}
