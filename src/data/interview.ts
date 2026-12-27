import type { InterviewQuestion } from "@/lib/types";
import { bankQuestions } from "./interviewBank";

/** Add questions by copying an object. topic = a category slug or "scenario". */
export const interviewQuestions: InterviewQuestion[] = [
  { id: "i1", topic: "sql", difficulty: "Beginner", question: "What is the difference between WHERE and HAVING?", answer: "WHERE filters rows before grouping; HAVING filters groups after aggregation. WHERE cannot use aggregate functions, HAVING can.", tags: ["filtering"] },
  { id: "i2", topic: "sql", difficulty: "Beginner", question: "Explain INNER JOIN vs LEFT JOIN.", answer: "INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from the left table and matching rows from the right; unmatched right columns are NULL.", tags: ["joins"] },
  { id: "i3", topic: "sql", difficulty: "Intermediate", question: "How do you find the second highest salary?", answer: "Use DENSE_RANK() OVER (ORDER BY salary DESC) and filter rank = 2, or SELECT MAX(salary) FROM t WHERE salary < (SELECT MAX(salary) FROM t). DENSE_RANK handles ties correctly.", tags: ["window functions"] },
  { id: "i4", topic: "sql", difficulty: "Advanced", question: "RANK vs DENSE_RANK vs ROW_NUMBER?", answer: "ROW_NUMBER gives unique sequential numbers. RANK gives ties the same rank and leaves gaps. DENSE_RANK gives ties the same rank without gaps.", tags: ["window functions"] },
  { id: "i5", topic: "python", difficulty: "Beginner", question: "List vs tuple vs set in Python?", answer: "List: ordered, mutable. Tuple: ordered, immutable. Set: unordered, unique elements, fast membership tests.", tags: ["basics"] },
  { id: "i6", topic: "python", difficulty: "Intermediate", question: "How do you handle missing values in pandas?", answer: "Inspect with isna().sum(); then drop (dropna), fill (fillna with mean/median/mode/constant), or interpolate. Choice depends on why data is missing and downstream use.", tags: ["pandas"] },
  { id: "i7", topic: "python", difficulty: "Intermediate", question: "merge vs join vs concat in pandas?", answer: "merge combines on keys (SQL-style joins), join is merge on index, concat stacks frames along an axis.", tags: ["pandas"] },
  { id: "i8", topic: "python", difficulty: "Advanced", question: "What are generators and why use them?", answer: "Functions using yield that produce values lazily, one at a time, saving memory when handling large data streams.", tags: ["advanced"] },
  { id: "i9", topic: "advanced-excel", difficulty: "Beginner", question: "VLOOKUP vs XLOOKUP?", answer: "XLOOKUP searches in any direction, defaults to exact match, returns arrays, and handles not-found with a built-in argument. VLOOKUP only looks right and relies on a column index.", tags: ["lookup"] },
  { id: "i10", topic: "advanced-excel", difficulty: "Intermediate", question: "What is Power Query used for?", answer: "Importing, cleaning and transforming data with repeatable steps that refresh automatically, replacing manual copy-paste cleanup.", tags: ["power query"] },
  { id: "i11", topic: "power-bi", difficulty: "Intermediate", question: "Calculated column vs measure?", answer: "A calculated column is computed per row at refresh and stored in the model; a measure is computed at query time in the filter context and doesn't increase model size.", tags: ["DAX"] },
  { id: "i12", topic: "power-bi", difficulty: "Advanced", question: "What is a star schema and why prefer it?", answer: "A central fact table joined to dimension tables. It simplifies relationships, improves performance and makes DAX predictable.", tags: ["modelling"] },
  { id: "i13", topic: "data-science-ml", difficulty: "Beginner", question: "What is overfitting and how do you prevent it?", answer: "A model learns noise in training data and performs poorly on new data. Prevent with more data, regularisation, simpler models, cross-validation and early stopping.", tags: ["ML basics"] },
  { id: "i14", topic: "data-science-ml", difficulty: "Intermediate", question: "Precision vs recall?", answer: "Precision = TP/(TP+FP): of predicted positives, how many are correct. Recall = TP/(TP+FN): of actual positives, how many were found. Choose based on cost of false positives vs negatives.", tags: ["metrics"] },
  { id: "i15", topic: "generative-ai", difficulty: "Beginner", question: "What is RAG?", answer: "Retrieval-Augmented Generation: retrieve relevant documents (via embeddings/vector search) and give them to the LLM as context so answers are grounded in your data.", tags: ["RAG"] },
  { id: "i16", topic: "generative-ai", difficulty: "Intermediate", question: "How do you reduce hallucinations?", answer: "Ground answers with RAG, constrain output formats, ask for citations, lower temperature, add validation and human review, and evaluate with test sets.", tags: ["evaluation"] },
  { id: "i17", topic: "agentic-ai", difficulty: "Intermediate", question: "Workflow vs agent?", answer: "A workflow follows predefined steps; an agent decides its own steps dynamically using tools. Prefer workflows when the path is known; agents when it is open-ended.", tags: ["agents"] },
  { id: "i18", topic: "agentic-ai", difficulty: "Advanced", question: "How would you make an agent reliable in production?", answer: "Narrow tool permissions, validate tool inputs/outputs, add retries and timeouts, log traces, evaluate on test tasks, and keep a human in the loop for risky actions.", tags: ["production"] },
  { id: "i19", topic: "scenario", difficulty: "Intermediate", question: "Sales dropped 10% last month. How do you investigate?", answer: "Verify the data is correct; segment by region, product, channel and customer type; compare to seasonality; check pricing, stock and marketing changes; isolate the driver and quantify its impact before recommending action.", tags: ["root cause"] },
  { id: "i20", topic: "scenario", difficulty: "Advanced", question: "How would you measure the success of a new feature?", answer: "Define a primary metric and guardrails, design an A/B test with adequate sample size, run it, check statistical significance and segment effects, then decide with business context.", tags: ["experimentation"] },
  ...bankQuestions,
];

export const interviewTopics = [
  { slug: "all", name: "All topics" },
  { slug: "sql", name: "SQL" }, { slug: "python", name: "Python" }, { slug: "advanced-excel", name: "Excel" },
  { slug: "power-bi", name: "Power BI" }, { slug: "data-science-ml", name: "Data Science & ML" },
  { slug: "generative-ai", name: "GenAI" }, { slug: "agentic-ai", name: "Agentic AI" }, { slug: "scenario", name: "Real-world scenarios" },
];
