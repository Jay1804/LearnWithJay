import type { Video } from "@/lib/types";

/**
 * Add your real videos here. Only `youtubeId` is needed to embed
 * (https://www.youtube.com/watch?v=THIS_PART). Entries with an empty youtubeId render a placeholder.
 */
export const videos: Video[] = [
  { id: "v1", title: "Data Analytics Roadmap: Where to Start", category: "data-analytics", description: "A step-by-step roadmap to become a data analyst.", youtubeId: "", featured: true, popular: true, publishedAt: "2025-01-10" },
  { id: "v2", title: "Advanced Excel: XLOOKUP vs VLOOKUP", category: "advanced-excel", description: "When and how to use modern lookup functions.", youtubeId: "", featured: true, publishedAt: "2025-01-05" },
  { id: "v3", title: "SQL Joins Explained with Examples", category: "sql", description: "INNER, LEFT, RIGHT and FULL joins demystified.", youtubeId: "", featured: true, popular: true, publishedAt: "2025-01-02" },
  { id: "v4", title: "Python pandas in 30 Minutes", category: "python", description: "The pandas essentials for data analysis.", youtubeId: "", popular: true, publishedAt: "2024-12-20" },
  { id: "v5", title: "Build Your First Power BI Dashboard", category: "power-bi", description: "Create a complete dashboard from scratch.", youtubeId: "", featured: true, publishedAt: "2024-12-12" },
  { id: "v6", title: "Machine Learning Basics for Analysts", category: "data-science-ml", description: "Regression and classification in plain English.", youtubeId: "", publishedAt: "2024-12-01" },
  { id: "v7", title: "Prompt Engineering for Analysts", category: "generative-ai", description: "Practical prompting patterns for data work.", youtubeId: "", popular: true, publishedAt: "2024-11-22" },
  { id: "v8", title: "What Are AI Agents? Build Your First One", category: "agentic-ai", description: "Agents, tools and workflows explained.", youtubeId: "", publishedAt: "2024-11-15" },
];
