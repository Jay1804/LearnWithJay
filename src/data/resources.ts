import type { Resource } from "@/lib/types";

/**
 * Free resources. `file` can be a path under /public (e.g. /downloads/x.csv) or any URL (S3, Drive).
 * Items without a file show "Coming soon". The three sample datasets below are real, downloadable files.
 */
export const resources: Resource[] = [
  { id: "r1", title: "Sales Data Practice Dataset", category: "sql", type: "SQL Dataset", description: "Sample orders dataset (CSV) for SQL and Excel practice.", file: "/downloads/sales_sample.csv", format: "CSV", level: "Beginner", featured: true },
  { id: "r2", title: "Employees Dataset", category: "sql", type: "SQL Dataset", description: "Employees & departments data for joins, window functions and aggregations.", file: "/downloads/employees_sample.csv", format: "CSV", level: "Intermediate", featured: true },
  { id: "r3", title: "SQL Setup & Practice Script", category: "sql", type: "SQL Dataset", description: "Creates sample tables and inserts data. Run it in any SQL engine.", file: "/downloads/practice_setup.sql", format: "SQL", level: "Beginner" },
  { id: "r4", title: "Python Data Cleaning Starter", category: "python", type: "Python Notebook", description: "Starter script that cleans the sales dataset with pandas.", file: "/downloads/clean_sales.py", format: "PY", level: "Beginner", featured: true },
  { id: "r5", title: "SQL Cheat Sheet (PDF)", category: "sql", type: "PDF Notes", description: "Quick reference for SQL syntax and patterns.", format: "PDF", level: "Beginner" },
  { id: "r6", title: "Excel Formulas Cheat Sheet", category: "advanced-excel", type: "PDF Notes", description: "The formulas analysts use most, with examples.", format: "PDF", level: "Beginner" },
  { id: "r7", title: "Excel Practice Workbook: Lookups", category: "advanced-excel", type: "Excel", description: "Hands-on exercises for XLOOKUP and INDEX-MATCH.", format: "XLSX", level: "Intermediate" },
  { id: "r8", title: "Power BI Sample Report", category: "power-bi", type: "Power BI", description: "Starter .pbix with a model and dashboard to explore.", format: "PBIX", level: "Beginner" },
  { id: "r9", title: "pandas Practice Notebook", category: "python", type: "Python Notebook", description: "Jupyter notebook with graded pandas exercises.", format: "IPYNB", level: "Intermediate" },
  { id: "r10", title: "Statistics Notes for Analysts", category: "data-science-ml", type: "PDF Notes", description: "Core statistics concepts explained simply.", format: "PDF", level: "Beginner" },
  { id: "r11", title: "SQL Interview Questions (PDF)", category: "sql", type: "Interview PDF", description: "Top SQL interview questions with answers.", format: "PDF", level: "Intermediate" },
  { id: "r12", title: "Prompt Engineering Guide", category: "generative-ai", type: "PDF Notes", description: "Prompt patterns and templates for everyday work.", format: "PDF", level: "Beginner" },
  { id: "r13", title: "Agentic AI Starter Assignment", category: "agentic-ai", type: "Assignment", description: "Build a simple tool-using agent. Brief and rubric.", format: "PDF", level: "Intermediate" },
  { id: "r14", title: "Data Analytics Capstone Brief", category: "data-analytics", type: "Assignment", description: "Project brief and dataset instructions for a capstone.", format: "PDF", level: "Advanced" },
];
