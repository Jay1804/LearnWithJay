import { redirect } from "next/navigation";
import Image from "next/image";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function Page() {
  if (await isAdmin()) redirect("/admin");
  const ok = adminConfigured();
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-900 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <Image src="/brand/logo.png" alt="" width={64} height={64} className="mx-auto h-16 w-16 rounded-full" />
        <h1 className="mt-4 text-center font-display text-2xl font-bold text-slate-900">Admin sign in</h1>
        {ok ? <LoginForm /> : (
          <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-semibold">Admin is not set up yet.</p>
            <p className="mt-1">Add these to <code>.env.local</code> and restart the server:</p>
            <pre className="mt-2 overflow-x-auto rounded bg-white p-2 text-xs">ADMIN_PASSWORD=choose-a-strong-password{"\n"}ADMIN_SESSION_SECRET=a-random-string-of-32+-characters</pre>
          </div>
        )}
      </div>
    </div>
  );
}
