"use client";
import { useEffect, useState } from "react";
import { parseCsv } from "@/lib/csv";
import { Bars } from "./Bars";

type Order = { date: string; region: string; product: string; category: string; quantity: number; revenue: number };
const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const compact = (n: number) => `₹${new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(n)}`;
const monthName = (m: string) => new Date(`${m}-01T00:00:00`).toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
const totals = (rows: Order[], key: "region" | "product" | "category") => {
  const sum: Record<string, number> = {};
  for (const r of rows) sum[r[key]] = (sum[r[key]] ?? 0) + r.revenue;
  return Object.entries(sum).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
};

export function SalesDashboard() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState(false);
  const [region, setRegion] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetch("/downloads/sales_sample.csv")
      .then((r) => { if (!r.ok) throw new Error(); return r.text(); })
      .then((text) => setOrders(parseCsv(text).slice(1).map(([, date, , region, product, category, q, price]) => ({ date, region, product, category, quantity: Number(q), revenue: Number(q) * Number(price) }))))
      .catch(() => setError(true));
  }, []);

  if (error) return <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">Could not load the data. Please refresh the page.</p>;
  if (!orders) return <p className="text-slate-500">Loading data…</p>;

  const rows = orders.filter((o) => (!region || o.region === region) && (!category || o.category === category));
  const revenue = rows.reduce((s, o) => s + o.revenue, 0);
  const stats = [
    ["Revenue", rupees(revenue)], ["Orders", rows.length.toLocaleString("en-IN")],
    ["Units sold", rows.reduce((s, o) => s + o.quantity, 0).toLocaleString("en-IN")],
    ["Average order value", rupees(rows.length ? revenue / rows.length : 0)],
  ];
  // every month in the data stays on the axis, so filtering does not move the columns
  const months = [...new Set(orders.map((o) => o.date.slice(0, 7)))].sort()
    .map((m) => ({ month: m, value: rows.filter((o) => o.date.startsWith(m)).reduce((s, o) => s + o.revenue, 0) }));
  const max = Math.max(1, ...months.map((m) => m.value));
  const card = "rounded-2xl border border-slate-200 bg-white p-5";
  const select = (label: string, value: string, set: (v: string) => void, key: "region" | "category") => (
    <label className="text-sm font-medium text-slate-700">{label}
      <select value={value} onChange={(e) => set(e.target.value)} className="ml-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
        <option value="">All</option>
        {[...new Set(orders.map((o) => o[key]))].sort().map((v) => <option key={v}>{v}</option>)}
      </select>
    </label>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-4">{select("Region", region, setRegion, "region")}{select("Category", category, setCategory, "category")}</div>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([label, value]) => <div key={label} className={card}><dt className="text-sm text-slate-500">{label}</dt><dd className="mt-1 text-2xl font-bold text-slate-900">{value}</dd></div>)}
      </dl>
      <section className={card}>
        <h2 className="font-display font-bold text-slate-900">Revenue by month</h2>
        <div className="mt-4 flex h-56 items-stretch gap-0.5 sm:gap-2">
          {months.map((m) => (
            <div key={m.month} title={`${monthName(m.month)}: ${rupees(m.value)}`} className="flex min-w-0 flex-1 flex-col items-center justify-end">
              <span className="hidden text-xs text-slate-600 md:block">{compact(m.value)}</span>
              <span className="w-full max-w-10 rounded-t bg-brand-600 hover:bg-brand-700" style={{ height: `${(m.value / max) * 85}%` }} />
              <span className="mt-1 text-[10px] text-slate-500 sm:hidden">{monthName(m.month)[0]}</span>
              <span className="mt-1 hidden w-full truncate text-center text-xs text-slate-500 sm:block">{monthName(m.month)}</span>
            </div>
          ))}
        </div>
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-slate-600">Show as a table</summary>
          <table className="mt-2 text-left"><thead><tr><th className="pr-8">Month</th><th>Revenue</th></tr></thead>
            <tbody>{months.map((m) => <tr key={m.month}><td className="pr-8">{monthName(m.month)}</td><td className="tabular-nums">{rupees(m.value)}</td></tr>)}</tbody></table>
        </details>
      </section>
      <div className="grid gap-5 lg:grid-cols-3">
        {([["Revenue by region", "region"], ["Revenue by category", "category"], ["Revenue by product", "product"]] as const).map(([title, key]) => (
          <section key={key} className={card}><h2 className="mb-3 font-display font-bold text-slate-900">{title}</h2><Bars data={totals(rows, key)} format={compact} /></section>
        ))}
      </div>
    </div>
  );
}
