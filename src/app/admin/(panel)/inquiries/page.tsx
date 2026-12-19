import { requireAdminPage } from "@/lib/auth";
import { readInquiries } from "@/lib/inquiries";
import { InquiriesTable } from "@/components/admin/InquiriesTable";

export default async function Page() {
  await requireAdminPage();
  return (<div><h1 className="font-display text-3xl font-bold text-slate-900">Inquiries &amp; enrollment requests</h1><p className="mt-1 mb-6 text-slate-600">Submitted from the Contact, Enrollment and 1-on-1 forms.</p><InquiriesTable items={await readInquiries()} /></div>);
}
