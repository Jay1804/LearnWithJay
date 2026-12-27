import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { DataExplorer } from "@/components/projects/DataExplorer";

export const metadata: Metadata = { title: "CSV Data Explorer", description: "Open any CSV file and get column types, missing values, statistics and charts in seconds." };

export default function Page() {
  return (<>
    <PageHero eyebrow="Live project" title="CSV Data Explorer" subtitle="Open any CSV file and get column types, missing values, statistics and charts in seconds." />
    <Container className="py-10"><DataExplorer /></Container>
  </>);
}
