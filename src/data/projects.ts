import type { Project } from "@/lib/types";

/** Initial projects, used until the first change in Admin > Live Projects. */
export const projects: Project[] = [
  {
    id: "pr-lekhee",
    title: "Lekhee Share",
    summary: "Share files, folders, videos and text with one short code and link. Links expire automatically.",
    why: "To make sharing files and text between devices and people quick, using just a short code or link.",
    url: "http://187.124.96.101:8000/",
  },
  {
    id: "pr-sales",
    title: "Sales Dashboard",
    summary: "An interactive dashboard showing revenue, orders and trends, with region and category filters. Uses sample data.",
    why: "To show how raw sales records turn into a dashboard that answers business questions.",
    url: "https://dataproacademy.tech/projects/sales-dashboard",
  },
  {
    id: "pr-explorer",
    title: "CSV Data Explorer",
    summary: "Open a CSV file and see column types, missing values, duplicates, statistics and charts. The file stays in your browser.",
    why: "To make the first step of any analysis, getting to know the data, quick and easy.",
    url: "https://dataproacademy.tech/projects/data-explorer",
  },
  {
    id: "pr-sql",
    title: "SQL Playground",
    summary: "Write and run SQL queries on sample orders, employees, products and regions tables.",
    why: "To let learners practise SQL without installing a database.",
    url: "https://dataproacademy.tech/projects/sql-playground",
  },
];
