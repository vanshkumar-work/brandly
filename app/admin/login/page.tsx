import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin/auth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false, follow: false, nocache: true },
};

async function LoginGate() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }
  return <AdminLoginForm />;
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg px-5">
          <div className="h-80 w-full max-w-md animate-pulse rounded-2xl border border-border-warm bg-surface dark:border-[#22304A] dark:bg-[#131C2E]" />
        </div>
      }
    >
      <LoginGate />
    </Suspense>
  );
}
