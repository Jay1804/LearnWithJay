export type Bar = { label: string; value: number };

/** Horizontal bars for one measure: one hue, every bar labelled with its value. */
export function Bars({ data, format = (n) => n.toLocaleString("en-IN") }: { data: Bar[]; format?: (n: number) => string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <ul className="space-y-2">
      {data.map((d) => (
        <li key={d.label} title={`${d.label}: ${format(d.value)}`} className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)_auto] items-center gap-2 text-sm">
          <span className="truncate text-slate-600">{d.label}</span>
          <span><span className="block h-3 rounded-r bg-brand-600" style={{ width: `${((d.value / max) * 100).toFixed(2)}%` }} /></span>
          <span className="tabular-nums text-slate-900">{format(d.value)}</span>
        </li>
      ))}
    </ul>
  );
}
