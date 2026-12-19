import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
      <Image src="/brand/logo.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full ring-2 ring-white/20" priority />
      <span className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
        Learn<span className="text-slate-300">With</span><span className="text-gold-400">Jay</span>
      </span>
    </Link>
  );
}
