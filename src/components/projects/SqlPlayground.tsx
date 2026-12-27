"use client";
import { useState } from "react";
import { CodeRunner } from "@/components/CodeRunner";

const examples = [
  ["Top customers", "SELECT customer, SUM(quantity * unit_price) AS revenue\nFROM orders\nGROUP BY customer\nORDER BY revenue DESC\nLIMIT 5;"],
  ["Profit by supplier", "SELECT p.supplier, SUM((o.unit_price - p.cost) * o.quantity) AS profit\nFROM orders o\nJOIN products p ON o.product = p.product\nGROUP BY p.supplier\nORDER BY profit DESC;"],
  ["Running total", "SELECT strftime('%Y-%m', order_date) AS month,\n       SUM(quantity * unit_price) AS revenue,\n       SUM(SUM(quantity * unit_price)) OVER (ORDER BY strftime('%Y-%m', order_date)) AS running\nFROM orders\nGROUP BY month\nORDER BY month;"],
  ["Salary by department", "SELECT department, COUNT(*) AS people, ROUND(AVG(salary)) AS avg_salary\nFROM employees\nGROUP BY department;"],
];
const START = "SELECT *\nFROM orders\nLIMIT 10;";

export function SqlPlayground() {
  const [code, setCode] = useState(START);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="font-display font-bold text-slate-900">Tables you can query</h2>
      <p className="mt-2 rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-600">orders(order_id, order_date, customer, region, product, category, quantity, unit_price)<br />employees(emp_id, name, department, salary, hire_date, manager_id)<br />products(product, supplier, cost)<br />regions(region, manager, target)</p>
      <div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-sm text-slate-500">Examples:</span>{examples.map(([name, sql]) => <button key={name} onClick={() => setCode(sql)} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200">{name}</button>)}</div>
      <CodeRunner lang="sql" code={code} starter={START} onChange={setCode} onChecked={() => {}} />
    </div>
  );
}
