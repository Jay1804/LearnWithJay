import Link from "next/link";
import { Clock, ArrowRight, Download, Play } from "lucide-react";
import type { Category, Course, Resource, Video } from "@/lib/types";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { Badge, levelTone } from "./ui";
import { Icon } from "./Icon";

export function CategoryCard({ c }: { c: Category }) {
  return (
    <Link href={`/categories/${c.slug}`} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
      <div className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${c.accent} p-3 text-white shadow-lg`}><Icon name={c.icon} className="h-6 w-6" /></div>
      <h3 className="font-display text-lg font-bold text-slate-900">{c.name}</h3>
      <p className="mt-1 text-sm text-slate-600">{c.tagline}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
    </Link>
  );
}

export function CourseCard({ c, catName }: { c: Course; catName?: string }) {
  const price = formatPrice(c.price, siteConfig.currencyLocale);
  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-3 flex flex-wrap items-center gap-2"><Badge tone={levelTone(c.level)}>{c.level}</Badge><Badge tone="slate">{catName ?? c.category}</Badge></div>
      <h3 className="font-display text-lg font-bold text-slate-900">{c.title}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-600">{c.summary}</p>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{c.duration}</span>
        <span className="font-semibold text-slate-900">{price ?? "Price coming soon"}</span>
      </div>
      <Link href={`/courses/${c.slug}`} className="mt-4 inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">View course</Link>
    </div>
  );
}

export function VideoCard({ v, catName }: { v: Video; catName?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-xl">
      <VideoEmbed v={v} />
      <div className="p-4">
        <Badge tone="blue">{catName ?? v.category}</Badge>
        <h3 className="mt-2 font-semibold text-slate-900">{v.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{v.description}</p>
      </div>
    </div>
  );
}

export function VideoEmbed({ v }: { v: Video }) {
  if (v.youtubeId) {
    return <iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`} title={v.title} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture" allowFullScreen />;
  }
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-ink-800 to-brand-800 text-center text-white">
      <Play className="mb-2 h-10 w-10 text-white/70" />
      <p className="px-4 text-xs text-slate-300">Placeholder: add <code className="rounded bg-white/10 px-1">youtubeId</code> in src/data/videos.ts</p>
    </div>
  );
}

export function ResourceCard({ r, catName }: { r: Resource; catName?: string }) {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-lg">
      <div className="mb-2 flex flex-wrap gap-2"><Badge tone="blue">{r.type}</Badge><Badge tone={levelTone(r.level)}>{r.level}</Badge></div>
      <h3 className="font-semibold text-slate-900">{r.title}</h3>
      <p className="mt-1 flex-1 text-sm text-slate-600">{r.description}</p>
      <p className="mt-2 text-xs text-slate-500">{catName ?? r.category} · {r.format}</p>
      {r.file ? (
        <a href={r.file} download className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"><Download className="h-4 w-4" />Download</a>
      ) : (
        <span className="mt-4 inline-flex items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-500">Coming soon</span>
      )}
    </div>
  );
}
