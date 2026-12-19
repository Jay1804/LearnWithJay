import type { Course } from "@/lib/types";

/**
 * SAMPLE COURSES. Edit freely. To add a course, copy an object and change the slug.
 * Prices are `null` until you set them, e.g. price: { amount: 4999, currency: "INR" }.
 */
export const courses: Course[] = [
  {
    slug: "complete-data-analytics", title: "Complete Data Analytics", category: "data-analytics", level: "Beginner",
    summary: "Go from zero to a job-ready analyst: Excel, SQL, Python and Power BI in one path.",
    description: "A structured program covering the complete analytics toolkit with a real business project at every stage.",
    duration: "12 weeks", format: "Live + recorded", price: null, featured: true,
    outcomes: ["Clean and analyse real business datasets", "Write SQL for analysis", "Build dashboards in Power BI", "Present insights to stakeholders", "Build a 3-project portfolio"],
    curriculum: [
      { title: "Module 1 · Analytics Foundations", lessons: ["Analyst role & workflow", "KPIs and metrics", "Data types & sources"] },
      { title: "Module 2 · Excel for Analysis", lessons: ["Formulas & lookups", "Pivot tables", "Dashboards"] },
      { title: "Module 3 · SQL", lessons: ["Queries & joins", "CTEs & window functions", "Case studies"] },
      { title: "Module 4 · Python", lessons: ["pandas essentials", "EDA", "Visualisation"] },
      { title: "Module 5 · Power BI", lessons: ["Modelling & DAX", "Dashboard design", "Publishing"] },
      { title: "Module 6 · Capstone", lessons: ["Project brief", "Build & review", "Presentation"] },
    ],
    assignments: ["Weekly graded exercises", "Dataset cleaning challenge", "SQL problem sets"],
    projects: ["Sales performance dashboard", "Customer churn analysis", "Capstone: end-to-end business case"],
  },
  {
    slug: "advanced-excel", title: "Advanced Excel", category: "advanced-excel", level: "Intermediate",
    summary: "Lookups, Power Query, dynamic arrays and dashboards for analysts.",
    description: "Level up your spreadsheet skills with the techniques used in real analyst and finance roles.",
    duration: "4 weeks", format: "Recorded + assignments", price: null, featured: true,
    outcomes: ["Use XLOOKUP, INDEX-MATCH and dynamic arrays", "Automate cleaning with Power Query", "Build interactive dashboards", "Create reusable templates"],
    curriculum: [
      { title: "Module 1 · Formula Mastery", lessons: ["Logical & text functions", "XLOOKUP / INDEX-MATCH", "Dynamic arrays"] },
      { title: "Module 2 · Pivot Tables", lessons: ["Grouping & calculated fields", "Slicers & timelines"] },
      { title: "Module 3 · Power Query", lessons: ["Import & transform", "Merge & append", "Refresh workflows"] },
      { title: "Module 4 · Dashboards", lessons: ["Chart design", "Interactivity", "Final project"] },
    ],
    assignments: ["Lookup challenge", "Messy-data cleanup", "Dashboard build"],
    projects: ["Interactive sales dashboard"],
  },
  {
    slug: "sql-for-data-analysis", title: "SQL for Data Analysis", category: "sql", level: "Beginner",
    summary: "Write the queries analysts use daily, and ace SQL interviews.",
    description: "Hands-on SQL with real business questions, from first SELECT to window functions.",
    duration: "5 weeks", format: "Recorded + practice sets", price: null, featured: true,
    outcomes: ["Query multi-table databases", "Use CTEs and subqueries", "Apply window functions", "Solve interview-style problems"],
    curriculum: [
      { title: "Module 1 · Query Basics", lessons: ["SELECT, WHERE, ORDER BY", "Aggregations", "GROUP BY & HAVING"] },
      { title: "Module 2 · Joins", lessons: ["INNER / LEFT joins", "Self joins", "Set operations"] },
      { title: "Module 3 · Analytical SQL", lessons: ["Subqueries & CTEs", "CASE", "Date handling"] },
      { title: "Module 4 · Window Functions", lessons: ["ROW_NUMBER, RANK", "LAG / LEAD", "Running totals"] },
    ],
    assignments: ["50+ practice queries", "Interview problem set"],
    projects: ["E-commerce analysis", "RFM customer segmentation"],
  },
  {
    slug: "python-for-data-analytics", title: "Python for Data Analytics", category: "python", level: "Beginner",
    summary: "Learn Python with pandas, NumPy and visualisation for real analysis work.",
    description: "No prior coding needed. Learn Python by analysing real datasets.",
    duration: "6 weeks", format: "Recorded + notebooks", price: null,
    outcomes: ["Write clean Python", "Analyse data with pandas", "Visualise with Matplotlib/Seaborn", "Automate repetitive tasks"],
    curriculum: [
      { title: "Module 1 · Python Basics", lessons: ["Syntax & types", "Control flow", "Functions"] },
      { title: "Module 2 · pandas", lessons: ["DataFrames", "Cleaning", "GroupBy & merge"] },
      { title: "Module 3 · Visualisation", lessons: ["Matplotlib", "Seaborn", "Storytelling"] },
      { title: "Module 4 · Mini Projects", lessons: ["EDA project", "Automation script"] },
    ],
    assignments: ["Notebook exercises each week", "Data cleaning challenge"],
    projects: ["EDA on a public dataset", "Report automation script"],
  },
  {
    slug: "power-bi-beginner-to-advanced", title: "Power BI: Beginner to Advanced", category: "power-bi", level: "Beginner",
    summary: "Model data, write DAX and build dashboards that tell a story.",
    description: "Complete Power BI course with data modelling, DAX and design best practices.",
    duration: "5 weeks", format: "Recorded + assignments", price: null,
    outcomes: ["Build star-schema data models", "Write DAX measures", "Design clear dashboards", "Publish and share reports"],
    curriculum: [
      { title: "Module 1 · Getting Started", lessons: ["Connect & transform", "Basic visuals"] },
      { title: "Module 2 · Data Modelling", lessons: ["Star schema", "Relationships"] },
      { title: "Module 3 · DAX", lessons: ["Measures vs columns", "CALCULATE & filters", "Time intelligence"] },
      { title: "Module 4 · Dashboard Design", lessons: ["Layout & colour", "Drill-through", "Publishing"] },
    ],
    assignments: ["Dashboard redesign", "DAX challenge set"],
    projects: ["Executive KPI dashboard", "HR analytics report"],
  },
  {
    slug: "data-science-machine-learning", title: "Data Science & Machine Learning", category: "data-science-ml", level: "Intermediate",
    summary: "Statistics and ML with Python: regression, classification and evaluation.",
    description: "Build, evaluate and explain machine-learning models on real problems.",
    duration: "10 weeks", format: "Live + recorded", price: null,
    outcomes: ["Apply statistics to data problems", "Build regression and classification models", "Evaluate and tune models", "Communicate model results"],
    curriculum: [
      { title: "Module 1 · Statistics", lessons: ["Distributions", "Hypothesis testing"] },
      { title: "Module 2 · Supervised Learning", lessons: ["Linear & logistic regression", "Trees & ensembles"] },
      { title: "Module 3 · Evaluation", lessons: ["Metrics", "Cross-validation", "Feature engineering"] },
      { title: "Module 4 · Projects", lessons: ["Problem framing", "Build & present"] },
    ],
    assignments: ["Weekly notebooks", "Kaggle-style challenge"],
    projects: ["House price prediction", "Customer churn classifier"],
  },
  {
    slug: "generative-ai-agentic-ai", title: "Generative AI & Agentic AI", category: "generative-ai", level: "Intermediate",
    summary: "Prompting, RAG and AI agents: build real AI-powered workflows.",
    description: "Learn to use and build with LLMs, from prompt engineering to tool-using agents.",
    duration: "6 weeks", format: "Live + recorded", price: null, featured: true,
    outcomes: ["Write effective prompts", "Build a RAG application", "Create tool-using agents", "Automate real workflows"],
    curriculum: [
      { title: "Module 1 · GenAI Foundations", lessons: ["How LLMs work", "Prompt engineering"] },
      { title: "Module 2 · RAG", lessons: ["Embeddings", "Vector search", "Evaluation"] },
      { title: "Module 3 · Agents", lessons: ["Tool calling", "Agent loops", "Memory"] },
      { title: "Module 4 · Workflow Automation", lessons: ["Orchestration", "Human-in-the-loop", "Capstone"] },
    ],
    assignments: ["Prompt lab", "RAG over your own documents"],
    projects: ["Chat with your data", "Data analyst agent"],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export function formatPrice(p: Course["price"], locale = "en-IN") {
  if (!p) return null;
  return new Intl.NumberFormat(locale, { style: "currency", currency: p.currency, maximumFractionDigits: 0 }).format(p.amount);
}
