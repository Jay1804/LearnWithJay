import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { collections } from "@/lib/collections";
import { readCollection } from "@/lib/store";
import { seedFor } from "@/lib/seeds";
import { readInquiries } from "@/lib/inquiries";

export default async function Page() {
  await requireAdminPage();
  const counts = await Promise.all(collections.map(async (c) => ({ c, n: (await readCollection(c.name, seedFor(c.name))).length })));
  const inq = await readInquiries();
  const fresh = inq.filter((i) => i.status === "new").length;
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-slate-600">Manage everything shown on the public site. Changes go live immediately.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {counts.map(({ c, n }) => (
          <Link key={c.name} href={`/admin/${c.name}`} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
            <p className="text-sm text-slate-500">{c.label}</p><p className="font-display text-3xl font-bold text-slate-900">{n}</p>
          </Link>
        ))}
        <Link href="/admin/inquiries" className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
          <p className="text-sm text-slate-500">Inquiries &amp; enrollment requests</p><p className="font-display text-3xl font-bold text-slate-900">{inq.length} <span className="text-base font-medium text-brand-600">{fresh} new</span></p>
        </Link>
      </div>
      <div className="mt-8 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-display text-lg font-bold">Homepage featured content</h2>
        <p className="mt-1 text-sm text-slate-600">Tick <strong>Feature on homepage</strong> when editing a course, video or resource. Videos and resources can also be marked <em>popular</em>.</p>
      </div>
    </div>
  );
}
