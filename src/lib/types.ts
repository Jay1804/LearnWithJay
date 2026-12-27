export type Level = "Beginner" | "Intermediate" | "Advanced";

export interface Category {
  slug: string;
  name: string;
  icon: string; // key in components/Icon.tsx
  tagline: string;
  description: string;
  accent: string; // tailwind gradient classes
  path: { level: Level; title: string; topics: string[] }[];
  projects: { title: string; summary: string }[];
}

export interface CourseModule { title: string; lessons: string[] }

export interface Course {
  slug: string;
  title: string;
  category: string; // Category.slug
  level: Level;
  summary: string;
  description: string;
  duration: string;
  format: string;
  /** null = "pricing announced soon". Edit here to set real prices. */
  price: { amount: number; currency: string; originalAmount?: number } | null;
  /** Optional external enrollment link (Razorpay/Stripe/Google Form). Falls back to the contact form. */
  enrollUrl?: string;
  featured?: boolean;
  outcomes: string[];
  curriculum: CourseModule[];
  assignments: string[];
  projects: string[];
}

export interface Video {
  id: string; // internal id
  title: string;
  category: string;
  description: string;
  /** YouTube video ID (the part after v=). Leave empty to show a placeholder. */
  youtubeId: string;
  duration?: string;
  featured?: boolean;
  popular?: boolean;
  /** ISO date, used for "latest" ordering */
  publishedAt: string;
}

export type ResourceType = "PDF Notes" | "Excel" | "SQL Dataset" | "Python Notebook" | "Power BI" | "Interview PDF" | "Assignment" | "Cheat Sheet" | "Handbook" | "Exercise File" | "GitHub" | "Online Guide";

export interface Resource {
  id: string;
  title: string;
  category: string;
  type: ResourceType;
  description: string;
  /** Path under /public (e.g. /downloads/x.csv) or a full URL (S3/Drive). Empty = "coming soon". */
  file?: string;
  format: string; // CSV, XLSX, PDF...
  level: Level;
  featured?: boolean;
}

export type PracticeKind = "SQL" | "Python" | "Excel" | "Case Study" | "Power BI" | "Business Problem";

export interface PracticeItem {
  id: string;
  title: string;
  kind: PracticeKind;
  category: string;
  level: Level;
  scenario: string;
  task: string;
  hints: string[];
  solution?: string; // shown on reveal
  solutionLang?: string;
  datasetFile?: string;
  /** Numbered instructions shown under the task. */
  steps?: string[];
  /** Python assert statements used by "Check answer". SQL compares with the solution instead. */
  tests?: string;
  /** Computes the expected value for questions answered by typing a result (Excel topic sets). */
  answerSql?: string;
  /** Related YouTube video. */
  videoId?: string; // /downloads/...
  starter?: string; // starter code
  /**
   * Future: automatic evaluation. A grader endpoint (FastAPI) would receive the learner's
   * submission and this config. See docs/ARCHITECTURE.md.
   */
  evaluation?: { mode: "manual" | "sql-result-match" | "python-tests"; expected?: string };
}

export interface InterviewQuestion {
  id: string;
  topic: string; // Category.slug or "scenario"
  difficulty: Level;
  question: string;
  answer: string;
  tags?: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  why?: string;
  url: string;
  /** Heading the project is listed under on the homepage. */
  group?: string;
  /** Case study, all optional. A project with a `problem` gets a case study page. */
  problem?: string;
  solution?: string;
  features?: string[];
  stack?: { title: string; summary: string }[];
  architecture?: string[];
  sdlc?: { title: string; summary: string }[];
  improvements?: string[];
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface Program {
  slug: string;
  title: string;
  summary: string;
  duration: string;
  icon: string;
  highlights: string[];
  /** Fee shown on the Job-Ready page. Empty = learners are asked to contact you. */
  price?: { amount: number; currency: string; originalAmount?: number } | null;
  /** Payment page (Razorpay, Stripe…). Empty = enrolment request form. */
  enrollUrl?: string;
}
