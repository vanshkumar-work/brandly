import { Suspense, type ReactNode } from "react";
import { requireAdminPageSession } from "@/lib/admin/auth";
import { AdminShell } from "@/components/admin/AdminShell";

async function ProtectedAdminGate({ children }: { children: ReactNode }) {
  const session = await requireAdminPageSession();
  return <AdminShell adminEmail={session.email}>{children}</AdminShell>;
}

export default function AdminProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg p-6">
          <div className="h-24 w-full max-w-md animate-pulse rounded-2xl border border-border-warm bg-surface dark:border-[#22304A] dark:bg-[#131C2E]" />
        </div>
      }
    >
      <ProtectedAdminGate>{children}</ProtectedAdminGate>
    </Suspense>
  );
}
