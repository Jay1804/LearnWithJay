import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig, type SocialKey } from "@/config/site";
import { getCategories } from "@/lib/content";
import { Container, SubscribeButton } from "./ui";
import { Logo } from "./Logo";

const labels: Record<SocialKey, string> = { youtube: "YouTube", facebook: "Facebook", linkedin: "LinkedIn", instagram: "Instagram", twitter: "X / Twitter", github: "GitHub", telegram: "Telegram", whatsapp: "WhatsApp" };

export function SocialLinks({ className = "" }: { className?: string }) {
  const items = (Object.keys(siteConfig.socials) as SocialKey[]).filter((k) => siteConfig.socials[k]);
  if (!items.length) return <p className="text-sm text-slate-400">Social links will appear here once configured in .env.local.</p>;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((k) => (
        <li key={k}><a href={siteConfig.socials[k]} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-slate-200 hover:bg-white/20">{labels[k]}</a></li>
      ))}
    </ul>
  );
}

export async function Footer() {
  const categories = await getCategories();
  return (
    <footer className="bg-ink-950 text-slate-300">
      <Container className="grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 text-sm text-slate-400">{siteConfig.tagline}</p>
          <div className="mt-5"><SubscribeButton /></div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Learn</h3>
          <ul className="space-y-2 text-sm">{categories.map((c) => <li key={c.slug}><Link className="hover:text-white" href={`/categories/${c.slug}`}>{c.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Platform</h3>
          <ul className="space-y-2 text-sm">
            {[...siteConfig.nav, { href: "/#faq", label: "FAQ" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }].map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Connect</h3>
          {siteConfig.contact.email && <a href={`mailto:${siteConfig.contact.email}`} className="mb-3 flex items-center gap-2 text-sm hover:text-white"><Mail className="h-4 w-4" />{siteConfig.contact.email}</a>}
          <SocialLinks />
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
    </footer>
  );
}
