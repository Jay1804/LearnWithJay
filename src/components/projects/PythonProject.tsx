/* eslint-disable @next/next/no-img-element */
import { Download } from "lucide-react";

const charts = [
  ["monthly_trend", "February is the best month (₹11.5 lakh) and May the weakest (₹3.3 lakh).", "Plan promotions ahead of the weak months."],
  ["category", "Electronics is about 83% of revenue.", "Grow furniture to reduce reliance on one category."],
  ["region_category", "North leads in electronics and East leads in furniture.", "Share East's furniture approach with North."],
  ["order_values", "Most orders are small, and a few large ones carry the revenue.", "Track large orders separately."],
  ["top_customers", "The top five customers give about 65% of revenue.", "Give them a named account contact."],
];

export function PythonProject() {
  const btn = "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold";
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <a href="/downloads/sales_visualisation.py" download className={`${btn} bg-emerald-600 text-white hover:bg-emerald-700`}><Download className="h-4 w-4" />Download the Python script</a>
        <a href="/downloads/sales_sample.csv" download className={`${btn} bg-slate-100 text-slate-800 hover:bg-slate-200`}><Download className="h-4 w-4" />Data file</a>
      </div>
      <p className="text-sm text-slate-600">The data is made-up sample data.</p>
      <div className="grid gap-5 lg:grid-cols-2">
        {charts.map(([file, finding, action]) => (
          <figure key={file} className="rounded-2xl border border-slate-200 bg-white p-4">
            <img src={`/projects/${file}.png`} alt={finding} className="w-full" />
            <figcaption className="mt-3 space-y-1 text-sm text-slate-700"><p><strong>Finding:</strong> {finding}</p><p><strong>Action:</strong> {action}</p></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
