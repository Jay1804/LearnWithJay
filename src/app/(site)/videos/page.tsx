import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getCategories, getVideos } from "@/lib/content";
import { PageHero, Section, SubscribeButton, SampleNote } from "@/components/ui";
import { VideoHub } from "@/components/VideoHub";

export const metadata: Metadata = { title: "YouTube Learning Hub", description: "Watch LearnWithJay tutorials organised by category." };

export default async function Page() {
  const [videos, categories] = await Promise.all([getVideos(), getCategories()]);
  return (<>
    <PageHero eyebrow="YouTube" title="Learning Hub" subtitle="Free tutorials organised by category. Watch here, then practise with the files."><SubscribeButton /></PageHero>
    <Section>
      {!siteConfig.socials.youtube && <div className="mb-4"><SampleNote>YouTube channel URL not configured. Set NEXT_PUBLIC_YOUTUBE_CHANNEL_URL in .env.local to enable the Subscribe buttons.</SampleNote></div>}
      <div className="mb-6"><SampleNote>Sample video entries. Add real YouTube IDs in src/data/videos.ts.</SampleNote></div>
      <VideoHub videos={videos} categories={categories} />
    </Section>
  </>);
}
