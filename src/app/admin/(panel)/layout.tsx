import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { collections } from "@/lib/collections";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdminPage();
  const links = [{ href: "/admin", label: "Dashboard" }, ...collections.map((c) => ({ href: `/admin/${c.name}`, label: c.label })), { href: "/admin/inquiries", label: "Inquiries" }];
  return (
    <div className="lg:flex">
      <AdminNav links={links} />
      <div className="min-w-0 flex-1 p-4 sm:p-8">{children}</div>
    </div>
  );
}
