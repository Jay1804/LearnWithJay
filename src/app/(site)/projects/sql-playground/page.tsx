import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { SqlPlayground } from "@/components/projects/SqlPlayground";

export const metadata: Metadata = { title: "SQL Playground", description: "Write any SQL query against sample business tables and see the result at once." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="SQL Playground" subtitle="Write any SQL query against sample business tables and see the result at once." />
    <Container className="py-10"><SqlPlayground /></Container>
  </>);
}
