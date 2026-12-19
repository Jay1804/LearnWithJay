import type { PracticeItem } from "@/lib/types";

/**
 * Practice problems. `evaluation` is the hook for future auto-grading
 * (see docs/ARCHITECTURE.md → "Practice evaluation"). Today learners self-check against the solution.
 */
export const practiceItems: PracticeItem[] = [
  { id: "p1", title: "Revenue by Region", kind: "SQL", category: "sql", level: "Beginner", datasetFile: "/downloads/sales_sample.csv",
    scenario: "The sales head wants to know which region earns the most.", task: "Using the orders table, return each region with its total revenue (quantity × unit_price), highest first.",
    hints: ["Revenue is quantity * unit_price per row.", "Use SUM with GROUP BY region.", "ORDER BY the total DESC."],
    starter: "SELECT\n  region,\n  -- your code\nFROM orders\n;", solution: "SELECT region, SUM(quantity * unit_price) AS revenue\nFROM orders\nGROUP BY region\nORDER BY revenue DESC;", solutionLang: "sql", evaluation: { mode: "sql-result-match" } },
  { id: "p2", title: "Top 3 Customers", kind: "SQL", category: "sql", level: "Intermediate", datasetFile: "/downloads/sales_sample.csv",
    scenario: "Marketing wants to reward the three best customers.", task: "Return the top 3 customers by total revenue with their rank.",
    hints: ["Aggregate revenue per customer first (CTE).", "Use RANK() or ROW_NUMBER() OVER (ORDER BY revenue DESC)."],
    starter: "WITH customer_rev AS (\n  -- your code\n)\nSELECT * FROM customer_rev;", solution: "WITH customer_rev AS (\n  SELECT customer, SUM(quantity*unit_price) AS revenue\n  FROM orders GROUP BY customer\n)\nSELECT customer, revenue, RANK() OVER (ORDER BY revenue DESC) AS rnk\nFROM customer_rev\nORDER BY rnk\nLIMIT 3;", solutionLang: "sql", evaluation: { mode: "sql-result-match" } },
  { id: "p3", title: "Salary Above Department Average", kind: "SQL", category: "sql", level: "Advanced", datasetFile: "/downloads/employees_sample.csv",
    scenario: "HR is reviewing pay equity.", task: "List employees earning more than the average salary of their own department.",
    hints: ["Compute AVG(salary) per department.", "Either join to a subquery or use AVG() OVER (PARTITION BY department)."],
    starter: "SELECT *\nFROM employees\n-- your code\n;", solution: "SELECT *\nFROM (\n  SELECT *, AVG(salary) OVER (PARTITION BY department) AS dept_avg FROM employees\n) t\nWHERE salary > dept_avg;", solutionLang: "sql", evaluation: { mode: "sql-result-match" } },
  { id: "p4", title: "Clean and Summarise Sales", kind: "Python", category: "python", level: "Beginner", datasetFile: "/downloads/sales_sample.csv",
    scenario: "You received a raw sales file and need monthly revenue.", task: "Load the CSV with pandas, add a revenue column and print revenue per month.",
    hints: ["pd.read_csv(..., parse_dates=['order_date'])", "df['order_date'].dt.to_period('M')", "groupby + sum"],
    starter: "import pandas as pd\n\ndf = pd.read_csv('sales_sample.csv')\n# your code", solution: "import pandas as pd\ndf = pd.read_csv('sales_sample.csv', parse_dates=['order_date'])\ndf['revenue'] = df['quantity'] * df['unit_price']\nprint(df.groupby(df['order_date'].dt.to_period('M'))['revenue'].sum())", solutionLang: "python", evaluation: { mode: "python-tests" } },
  { id: "p5", title: "Two-Sum Problem", kind: "Python", category: "python", level: "Intermediate",
    scenario: "A classic interview warm-up.", task: "Write two_sum(nums, target) returning indices of the two numbers that add up to target. Aim for O(n).",
    hints: ["Store seen values in a dict.", "For each x check whether target - x was seen."],
    starter: "def two_sum(nums, target):\n    pass", solution: "def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i", solutionLang: "python", evaluation: { mode: "python-tests" } },
  { id: "p6", title: "Lookup Challenge", kind: "Excel", category: "advanced-excel", level: "Intermediate", datasetFile: "/downloads/sales_sample.csv",
    scenario: "Add a price tier column to the sales data.", task: "Open the CSV in Excel. Using XLOOKUP or IFS, label each row 'Premium' (unit_price ≥ 10,000), 'Standard' (≥ 1,000) or 'Budget'. Then build a pivot table of revenue by tier and region.",
    hints: ["IFS handles multiple thresholds.", "Insert → PivotTable; put tier in Rows, region in Columns."],
    solution: "=IFS(H2>=10000,\"Premium\",H2>=1000,\"Standard\",TRUE,\"Budget\")", solutionLang: "excel", evaluation: { mode: "manual" } },
  { id: "p7", title: "Churn Case Study", kind: "Case Study", category: "data-analytics", level: "Intermediate",
    scenario: "A subscription business sees monthly churn rise from 3% to 5%.", task: "Write a one-page analysis plan: which questions you would ask, what data you need, which metrics and segments you would examine, and what you would recommend testing.",
    hints: ["Segment by tenure, plan and acquisition channel.", "Separate voluntary from involuntary churn.", "Define success metrics before proposing fixes."], evaluation: { mode: "manual" } },
  { id: "p8", title: "Sales Dashboard Assignment", kind: "Power BI", category: "power-bi", level: "Beginner", datasetFile: "/downloads/sales_sample.csv",
    scenario: "Leadership wants a one-page view of sales performance.", task: "Import the CSV into Power BI. Build a page with revenue KPI cards, revenue by region, monthly trend and top products. Add a region slicer.",
    hints: ["Create a measure: Revenue = SUMX(Sales, Sales[quantity]*Sales[unit_price]).", "Keep to 5–6 visuals and consistent colours."], evaluation: { mode: "manual" } },
  { id: "p9", title: "Reduce Delivery Delays", kind: "Business Problem", category: "data-analytics", level: "Advanced",
    scenario: "An e-commerce company sees 18% of orders delivered late (illustrative figure).", task: "Define the metrics, the data you would pull, hypotheses for causes, and how you would quantify the business impact of fixing them.",
    hints: ["Break the delay down by warehouse, carrier and region.", "Estimate cost of delays (refunds, churn)."], evaluation: { mode: "manual" } },
];
