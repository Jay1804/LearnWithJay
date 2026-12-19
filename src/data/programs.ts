import type { Program } from "@/lib/types";

export const programs: Program[] = [
  { slug: "job-ready-data-analyst", title: "Job-Ready Data Analyst Program", icon: "briefcase", duration: "16 weeks (sample)", summary: "Excel, SQL, Python and Power BI with portfolio projects and interview prep, built around real business problems.", highlights: ["4 real-world business projects", "Weekly assignments with feedback", "Portfolio & GitHub setup", "Mock interviews"] },
  { slug: "python-sql-interview", title: "Python & SQL Interview Preparation", icon: "target", duration: "6 weeks (sample)", summary: "Targeted practice on the SQL and Python problems asked in analyst and data roles.", highlights: ["200+ problems (sample target)", "Timed technical assessments", "Pattern-based problem solving", "Solution walkthroughs"] },
];

export const careerSteps = [
  { icon: "layers", title: "Real-world business projects", text: "Work on realistic datasets and business questions, not toy examples." },
  { icon: "folder", title: "Portfolio development", text: "Package your projects into a portfolio and GitHub that recruiters can review." },
  { icon: "file", title: "Resume preparation", text: "Learn to present your skills and projects with impact." },
  { icon: "mic", title: "Mock interviews", text: "Practice technical and behavioural interviews with feedback." },
  { icon: "check", title: "Technical assessments", text: "Timed SQL, Python and Excel tests that mirror hiring screens." },
  { icon: "industry", title: "Industry-oriented assignments", text: "Assignments modelled on tasks from retail, finance, HR and marketing." },
];
