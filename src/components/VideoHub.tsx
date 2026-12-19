"use client";
import { useMemo, useState } from "react";
import type { Category, Video } from "@/lib/types";
import { VideoCard } from "./Cards";
import { Chips, Empty } from "./Filters";

export function VideoHub({ videos, categories }: { videos: Video[]; categories: Category[] }) {
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("latest");
  const list = useMemo(() => {
    const l = videos.filter((v) => cat === "all" || v.category === cat);
    if (sort === "popular") return [...l].sort((a, b) => Number(!!b.popular) - Number(!!a.popular));
    return [...l].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }, [videos, cat, sort]);
  return (
    <div>
      <div className="mb-6 space-y-4">
        <Chips value={cat} onChange={setCat} options={[{ value: "all", label: "All" }, ...categories.map((c) => ({ value: c.slug, label: c.name }))]} />
        <Chips value={sort} onChange={setSort} options={[{ value: "latest", label: "Latest" }, { value: "popular", label: "Popular first" }]} />
      </div>
      {list.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((v) => <VideoCard key={v.id} v={v} catName={categories.find((c) => c.slug === v.category)?.name} />)}</div> : <Empty text="No videos in this category yet." />}
    </div>
  );
}
