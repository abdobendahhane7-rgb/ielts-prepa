import Link from "next/link";
import { LayoutDashboard, Users, Crown } from "lucide-react";

type AdminSidebarProps = {
  currentPath: string;
};

const links = [
  {
    title: "Admin Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Premium Requests",
    href: "/admin/premium-requests",
    icon: Crown,
  },
];

export default function AdminSidebar({ currentPath }: AdminSidebarProps) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-950">
      <div className="sticky top-0 p-6">
        <div className="mb-8">
          <Link href="/admin/dashboard" className="text-xl font-bold tracking-tight">
            IELTS <span className="text-blue-500">Prepa</span>
          </Link>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Admin control panel
          </p>
        </div>

        <nav className="space-y-3">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = currentPath === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-blue-400"
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}