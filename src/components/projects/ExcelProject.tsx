/* eslint-disable @next/next/no-img-element */
import { Download } from "lucide-react";

const findings = [
  ["Electronics drives the business", "₹68.96 lakh of ₹83.40 lakh revenue. Protect laptop and phone stock first."],
  ["Stationery sells often but earns little", "62 orders bring ₹31,230. Bundle it with higher-value items."],
  ["Sales are uneven across months", "February and November peak; January and May are weakest. Plan offers for the weak months."],
];

export function ExcelProject() {
  return (
    <div className="space-y-6">
      <a href="/downloads/sales_dashboard.xlsx" download className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"><Download className="h-4 w-4" />Download the Excel dashboard</a>
      <p className="text-sm text-slate-600">Open it in Excel, click the yellow cell on the Dashboard sheet and pick a region. The data is made-up sample data.</p>
      <img src="/projects/excel_dashboard.png" alt="The Excel dashboard: headline figures, monthly, category and product tables, and three bar charts" className="w-full rounded-2xl border border-slate-200 bg-white" />
      <div className="grid gap-4 md:grid-cols-3">{findings.map(([t, d]) => <div key={t} className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-display font-bold text-slate-900">{t}</h2><p className="mt-1 text-sm text-slate-600">{d}</p></div>)}</div>
    </div>
  );
}
