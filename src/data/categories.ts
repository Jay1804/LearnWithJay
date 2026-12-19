import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "data-analytics", name: "Data Analytics", icon: "chart", accent: "from-blue-500 to-cyan-400",
    tagline: "Turn raw data into decisions.",
    description: "Learn the full analytics workflow: asking the right question, cleaning data, exploring, visualising and communicating insights to stakeholders.",
    path: [
      { level: "Beginner", title: "Analytics Foundations", topics: ["What analysts do", "Types of data", "KPIs & metrics", "Spreadsheet basics"] },
      { level: "Intermediate", title: "Analysis in Practice", topics: ["Data cleaning", "EDA", "Cohort & funnel analysis", "A/B test basics"] },
      { level: "Advanced", title: "Business Impact", topics: ["Storytelling with data", "Stakeholder reporting", "Forecasting basics", "End-to-end case studies"] },
    ],
    projects: [{ title: "Sales Performance Analysis", summary: "Find growth levers from a retail sales dataset." }, { title: "Customer Churn Study", summary: "Identify why customers leave and what to do about it." }],
  },
  {
    slug: "advanced-excel", name: "Advanced Excel", icon: "sheet", accent: "from-emerald-500 to-teal-400",
    tagline: "Go beyond formulas and pivot tables.",
    description: "Master the Excel skills analysts use every day: lookups, dynamic arrays, Power Query, pivot tables and dashboards.",
    path: [
      { level: "Beginner", title: "Excel Essentials", topics: ["Formatting & shortcuts", "Core formulas", "Sorting & filtering", "Charts"] },
      { level: "Intermediate", title: "Analyst Toolkit", topics: ["XLOOKUP & INDEX-MATCH", "Pivot tables", "Conditional logic", "Data validation"] },
      { level: "Advanced", title: "Automation & Dashboards", topics: ["Power Query", "Dynamic arrays", "Interactive dashboards", "Intro to VBA"] },
    ],
    projects: [{ title: "Interactive Sales Dashboard", summary: "Slicer-driven dashboard built with pivots and charts." }, { title: "Automated Monthly Report", summary: "Power Query pipeline that refreshes in one click." }],
  },
  {
    slug: "sql", name: "SQL & Database", icon: "database", accent: "from-indigo-500 to-blue-400",
    tagline: "Query data like a pro.",
    description: "From SELECT to window functions: learn SQL for analysis and prepare for the questions interviewers actually ask.",
    path: [
      { level: "Beginner", title: "SQL Basics", topics: ["SELECT & WHERE", "Aggregations", "GROUP BY & HAVING", "Joins"] },
      { level: "Intermediate", title: "Analytical SQL", topics: ["Subqueries & CTEs", "CASE logic", "Date functions", "Set operations"] },
      { level: "Advanced", title: "Advanced SQL", topics: ["Window functions", "Query optimisation", "Indexes", "Data modelling"] },
    ],
    projects: [{ title: "E-commerce Database Analysis", summary: "Answer business questions across multiple joined tables." }, { title: "Customer Segmentation in SQL", summary: "RFM segmentation using CTEs and window functions." }],
  },
  {
    slug: "python", name: "Python Programming", icon: "code", accent: "from-yellow-400 to-blue-500",
    tagline: "Python for analysis and automation.",
    description: "Learn Python from the ground up with a focus on data work: pandas, NumPy, visualisation and automation scripts.",
    path: [
      { level: "Beginner", title: "Python Fundamentals", topics: ["Variables & types", "Control flow", "Functions", "Lists, dicts & sets"] },
      { level: "Intermediate", title: "Python for Data", topics: ["pandas", "NumPy", "Matplotlib & Seaborn", "File handling & APIs"] },
      { level: "Advanced", title: "Production Python", topics: ["OOP", "Error handling & testing", "Automation scripts", "Packaging projects"] },
    ],
    projects: [{ title: "Data Cleaning Toolkit", summary: "Reusable pandas functions to clean messy datasets." }, { title: "Web Data Collector", summary: "Pull data from an API and analyse it." }],
  },
  {
    slug: "power-bi", name: "Power BI & Visualization", icon: "pie", accent: "from-amber-400 to-orange-500",
    tagline: "Build dashboards people actually use.",
    description: "Model data, write DAX and design clear, interactive dashboards in Power BI, plus principles of effective data visualisation.",
    path: [
      { level: "Beginner", title: "Power BI Basics", topics: ["Connecting data", "Power Query", "Basic visuals", "Report layout"] },
      { level: "Intermediate", title: "Modelling & DAX", topics: ["Star schema", "Relationships", "DAX measures", "Time intelligence"] },
      { level: "Advanced", title: "Enterprise Dashboards", topics: ["Row-level security", "Performance tuning", "Publishing & sharing", "Design systems"] },
    ],
    projects: [{ title: "Executive KPI Dashboard", summary: "One-page leadership dashboard with drill-through." }, { title: "HR Analytics Report", summary: "Attrition and hiring insights dashboard." }],
  },
  {
    slug: "data-science-ml", name: "Data Science & ML", icon: "brain", accent: "from-violet-500 to-blue-500",
    tagline: "Statistics, modelling and machine learning.",
    description: "Understand the statistics behind the models and build, evaluate and explain machine-learning solutions to real problems.",
    path: [
      { level: "Beginner", title: "Stats & ML Intro", topics: ["Descriptive statistics", "Probability", "Hypothesis testing", "ML workflow"] },
      { level: "Intermediate", title: "Core ML", topics: ["Regression", "Classification", "Feature engineering", "Model evaluation"] },
      { level: "Advanced", title: "Applied ML", topics: ["Ensembles", "Time series", "Model deployment basics", "Explainability"] },
    ],
    projects: [{ title: "House Price Predictor", summary: "Regression with feature engineering and evaluation." }, { title: "Churn Classifier", summary: "Predict churn and explain the drivers." }],
  },
  {
    slug: "generative-ai", name: "Generative AI", icon: "sparkles", accent: "from-fuchsia-500 to-blue-500",
    tagline: "Use LLMs to work smarter and build more.",
    description: "Understand how large language models work and learn prompt engineering, RAG and practical GenAI applications.",
    path: [
      { level: "Beginner", title: "GenAI Foundations", topics: ["How LLMs work", "Prompt engineering", "Using AI tools responsibly", "AI for analysts"] },
      { level: "Intermediate", title: "Building with LLMs", topics: ["LLM APIs", "Embeddings", "RAG basics", "Evaluating outputs"] },
      { level: "Advanced", title: "GenAI Applications", topics: ["Advanced RAG", "Fine-tuning concepts", "Guardrails & safety", "Shipping GenAI apps"] },
    ],
    projects: [{ title: "Chat with Your Data", summary: "A Q&A app over your own documents." }, { title: "AI Report Summariser", summary: "Summarise business reports into key insights." }],
  },
  {
    slug: "agentic-ai", name: "Agentic AI & Automation", icon: "bot", accent: "from-cyan-400 to-indigo-500",
    tagline: "Build AI agents and automated workflows.",
    description: "Go from single prompts to agents that use tools, plan multi-step tasks and automate real workflows.",
    path: [
      { level: "Beginner", title: "Agent Concepts", topics: ["What is an agent", "Tool use / function calling", "Workflow vs agent", "No-code automation"] },
      { level: "Intermediate", title: "Building Agents", topics: ["Agent frameworks", "Memory & state", "MCP & tool integration", "Human-in-the-loop"] },
      { level: "Advanced", title: "Production Agents", topics: ["Multi-agent systems", "Evaluation & observability", "Cost & latency", "Deployment"] },
    ],
    projects: [{ title: "Data Analyst Agent", summary: "An agent that queries a database and writes a summary." }, { title: "Email-to-Report Automation", summary: "Automated workflow from inbox to dashboard." }],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const categoryName = (slug: string) => getCategory(slug)?.name ?? slug;
