"use client";
import { useState } from "react";
import { Download } from "lucide-react";
import model from "@/data/wineModel.json";
import { predict } from "@/lib/wine";
import { Bars } from "./Bars";

const label = (f: string) => f.replace(/_/g, " ").replace("od280/od315 of diluted wines", "OD280/OD315 ratio");
const percent = (n: number) => `${(n * 100).toFixed(1)}%`;
// average size of each measurement's weight across the three classes
const influence = model.features
  .map((f, i) => ({ label: label(f), value: model.coef.reduce((s, w) => s + Math.abs(w[i]), 0) / model.coef.length }))
  .sort((a, b) => b.value - a.value).slice(0, 6);

export function WineProject() {
  const [values, setValues] = useState(model.examples[0]);
  const probs = predict(values);
  const best = probs.indexOf(Math.max(...probs));
  const card = "rounded-2xl border border-slate-200 bg-white p-5";
  const title = "font-display font-bold text-slate-900";
  return (
    <div className="space-y-5">
      <a href="/downloads/wine_classification.py" download className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"><Download className="h-4 w-4" />Download the training script</a>
      <section className={card}>
        <h2 className={title}>Try the model</h2>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600">Load a test wine:{model.examples.map((e, k) => <button key={k} onClick={() => setValues(e)} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200">Cultivar {k + 1} sample</button>)}</div>
        <div className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {model.features.map((f, i) => (
            <label key={f} className="text-sm capitalize text-slate-700">
              <span className="flex justify-between"><span>{label(f)}</span><span className="tabular-nums text-slate-900">{values[i].toFixed(2)}</span></span>
              <input type="range" min={model.min[i]} max={model.max[i]} step={0.01} value={values[i]} onChange={(e) => setValues(values.map((v, j) => (j === i ? Number(e.target.value) : v)))} className="w-full accent-blue-600" />
            </label>
          ))}
        </div>
        <div aria-live="polite" className="mt-5 rounded-xl bg-brand-50 p-4">
          <p className="mb-3 text-lg font-bold text-slate-900">Prediction: Cultivar {best + 1} ({percent(probs[best])})</p>
          <Bars data={probs.map((value, k) => ({ label: `Cultivar ${k + 1}`, value }))} format={percent} />
        </div>
      </section>
      <div className="grid items-start gap-5 lg:grid-cols-3">
        <section className={card}><h2 className={`${title} mb-3`}>Model comparison</h2><Bars data={model.scores.map(([name, v]) => ({ label: String(name), value: Number(v) }))} format={percent} /><p className="mt-2 text-xs text-slate-500">5-fold cross-validation on {model.train} training wines.</p></section>
        <section className={card}>
          <h2 className={`${title} mb-3`}>Test results: {percent(model.accuracy)}</h2>
          <table className="w-full text-center text-sm">
            <thead><tr><th className="text-left font-medium text-slate-500">Actual \ predicted</th><th>1</th><th>2</th><th>3</th></tr></thead>
            <tbody>{model.matrix.map((row, i) => <tr key={i} className="border-t border-slate-100"><th className="py-1 text-left">Cultivar {i + 1}</th>{row.map((n, j) => <td key={j} className={i === j ? "bg-brand-50 font-bold" : ""}>{n}</td>)}</tr>)}</tbody>
          </table>
          <p className="mt-2 text-xs text-slate-500">{model.test} wines the model had not seen. The dataset is small, so expect lower accuracy on wines from elsewhere.</p>
        </section>
        <section className={card}><h2 className={`${title} mb-3`}>Most influential measurements</h2><Bars data={influence} format={(n) => n.toFixed(2)} /></section>
      </div>
      <p className="text-sm text-slate-500">Data: Wine dataset, UCI Machine Learning Repository, CC BY 4.0.</p>
    </div>
  );
}
