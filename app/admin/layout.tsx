import { ReactNode } from "react";
import { requireAdmin } from "@/lib/session";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { headers } from "next/headers";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();

  const headersList = await headers();
  const currentPath = headersList.get("x-current-path") || "/admin/dashboard";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="flex min-h-screen">
        <AdminSidebar currentPath={currentPath} />

        <div className="flex min-h-screen flex-1 flex-col">
          {children}
        </div>
      </div>
    </main>
  );
}