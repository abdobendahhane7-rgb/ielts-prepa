"use client";

import Link from "next/link";
import {
  Menu,
  LayoutDashboard,
  Users,
  Crown,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import LogoutButton from "@/components/LogoutButton";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type AdminTopbarProps = {
  title: string;
  description: string;
  currentPath: string;
};

const adminLinks = [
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

export default function AdminTopbar({
  title,
  description,
  currentPath,
}: AdminTopbarProps) {
  return (
    <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
              Admin Panel
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {description}
            </p>
          </div>

          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-xl">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-[88%] border-slate-200 bg-white p-0 dark:border-slate-800 dark:bg-slate-950 sm:max-w-sm"
              >
                <div className="flex h-full flex-col">
                  <SheetHeader className="border-b border-slate-200 px-6 py-5 dark:border-slate-800">
                    <SheetTitle className="text-left text-lg font-semibold">
                      IELTS <span className="text-blue-500">Prepa</span>
                    </SheetTitle>
                    <p className="text-left text-sm text-slate-500 dark:text-slate-400">
                      Admin control panel
                    </p>
                  </SheetHeader>

                  <div className="flex-1 px-6 py-6">
                    <div className="space-y-3">
                      {adminLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = currentPath === link.href;

                        return (
                          <Link
                            key={link.href}
                            href={link.href}
                            className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-base font-medium transition ${
                              isActive
                                ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                                : "border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                            {link.title}
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-8 rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                      <p className="mb-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                        Preferences
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Language</span>
                        <LanguageToggle />
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm font-medium">Theme</span>
                        <ThemeToggle />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 px-6 py-5 dark:border-slate-800">
                    <LogoutButton className="w-full rounded-2xl" />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <ThemeToggle />
          <LogoutButton className="rounded-xl" />
        </div>
      </div>
    </div>
  );
}