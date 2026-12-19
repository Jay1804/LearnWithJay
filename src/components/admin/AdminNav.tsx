"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";

export function AdminNav({ links }: { links: { href: string; label: string }[] }) {
  const path = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false);
  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); router.replace("/admin/login"); router.refresh(); }
  return (
    <aside className="bg-ink-900 text-slate-300 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:overflow-y-auto">
      <div className="flex items-center justify-between p-4"><Logo /><button className="text-white lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button></div>
      <nav className={`${open ? "block" : "hidden"} px-3 pb-4 lg:block`} aria-label="Admin">
        {links.map((l) => {
          const active = l.href === "/admin" ? path === "/admin" : path.startsWith(l.href);
          return <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`mb-1 block rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"}`}>{l.label}</Link>;
        })}
        <hr className="my-3 border-white/10" />
        <Link href="/" target="_blank" className="block rounded-lg px-3 py-2 text-sm hover:bg-white/5 hover:text-white">View site ↗</Link>
        <button onClick={logout} className="mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm text-red-300 hover:bg-white/5">Sign out</button>
      </nav>
    </aside>
  );
}
