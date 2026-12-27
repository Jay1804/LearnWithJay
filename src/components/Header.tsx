"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { Container } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const active = (href: string) => path === href || path.startsWith(href + "/");
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-900/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {siteConfig.nav.map((n) => (
            <Link key={n.href} href={n.href} className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition ${active(n.href) ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}>{n.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <Link href="/contact" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:text-white">Contact</Link>
          {siteConfig.socials.youtube ? (
            <a href={siteConfig.socials.youtube} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Subscribe</a>
          ) : (
            <Link href="/videos" className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Videos</Link>
          )}
        </div>
        <button className="rounded-lg p-2 text-white xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      {open && (
        <nav className="border-t border-white/10 bg-ink-900 xl:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-3">
            {[...siteConfig.nav, { href: "/#faq", label: "FAQ" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`rounded-lg px-3 py-3 text-base font-medium ${active(n.href) ? "bg-white/10 text-white" : "text-slate-300"}`}>{n.label}</Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
