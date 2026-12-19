import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({ children, className = "", id, dark }: { children: ReactNode; className?: string; id?: string; dark?: boolean }) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${dark ? "bg-ink-900 text-white" : ""} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, dark, align = "left" }: { eyebrow?: string; title: string; subtitle?: string; dark?: boolean; align?: "left" | "center" }) {
  return (
    <div className={`mb-10 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-500">{eyebrow}</p>}
      <h2 className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-slate-900"}`}>{title}</h2>
      {subtitle && <p className={`mt-3 text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>{subtitle}</p>}
    </div>
  );
}

export function PageHero({ title, subtitle, eyebrow, children }: { title: string; subtitle?: string; eyebrow?: string; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-ink-900 text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
      <Container className="relative py-14 sm:py-20">
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold-400">{eyebrow}</p>}
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </div>
  );
}

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "secondary" | "gold" | "ghost"; className?: string; external?: boolean };
const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-600/25",
  secondary: "bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50",
  gold: "bg-gold-400 text-ink-900 hover:bg-gold-500 shadow-lg shadow-yellow-500/20",
  ghost: "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20",
};
export function Button({ href, children, variant = "primary", className = "", external }: BtnProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${variants[variant]} ${className}`;
  if (external || /^https?:/.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>;
  return <Link href={href} className={cls}>{children}</Link>;
}

export function Badge({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "green" | "amber" | "violet" | "slate" }) {
  const t = { blue: "bg-brand-50 text-brand-700", green: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-700", violet: "bg-violet-50 text-violet-700", slate: "bg-slate-100 text-slate-700" }[tone];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${t}`}>{children}</span>;
}

export const levelTone = (l: string) => (l === "Beginner" ? "green" : l === "Intermediate" ? "amber" : "violet") as "green" | "amber" | "violet";

export function SampleNote({ children }: { children?: ReactNode }) {
  if (!siteConfig.showSampleBadges) return null;
  return <p className="rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800">{children ?? "Sample content: replace with your real details in the src/data files."}</p>;
}

export function SubscribeButton({ className = "", variant = "red" }: { className?: string; variant?: "red" | "outline" }) {
  const url = siteConfig.socials.youtube;
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${variant === "red" ? "bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/25" : "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20"} ${className}`;
  const icon = <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" /></svg>;
  if (!url) return <button type="button" disabled title="Set NEXT_PUBLIC_YOUTUBE_CHANNEL_URL in .env.local" className={`${cls} cursor-not-allowed opacity-70`}>{icon} Subscribe on YouTube</button>;
  return <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>{icon} Subscribe on YouTube</a>;
}

export function BookButton({ className = "", variant = "gold" }: { className?: string; variant?: "gold" | "ghost" | "primary" }) {
  return <Button href={siteConfig.bookingUrl ?? "/book-1on1"} variant={variant} className={className}>Book a 1-on-1 Session</Button>;
}
