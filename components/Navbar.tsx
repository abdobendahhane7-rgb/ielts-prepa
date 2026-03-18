import Link from "next/link";
import {
  Menu,
  Settings,
  LayoutDashboard,
  LogIn,
  UserPlus,
  Shield,
  Users,
  Crown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import LogoutButton from "@/components/LogoutButton";
import { getCurrentUser } from "@/lib/session";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default async function Navbar() {
  const user = await getCurrentUser();
  const isAdmin = user?.email === process.env.ADMIN_EMAIL;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 text-slate-900 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80 dark:text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href={isAdmin ? "/admin/dashboard" : user ? "/dashboard" : "/"}
          className="text-xl font-bold tracking-tight"
        >
          IELTS <span className="text-blue-500">Prepa</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {!isAdmin && (
            <Link
              href="/"
              className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
            >
              Home
            </Link>
          )}

          {!isAdmin && (
            <Link
              href="/pricing"
              className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
            >
              Pricing
            </Link>
          )}

          {!isAdmin && (
            <Link
              href="/simulator"
              className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
            >
              Simulator
            </Link>
          )}

          {!isAdmin && (
            <Link
              href="/support"
              className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
            >
              Support
            </Link>
          )}

          {user && !isAdmin && (
            <>
              <Link
                href="/dashboard"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Dashboard
              </Link>

              <Link
                href="/settings"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Settings
              </Link>
            </>
          )}

          {user && isAdmin && (
            <>
              <Link
                href="/admin/dashboard"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Admin Dashboard
              </Link>

              <Link
                href="/admin/users"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Users
              </Link>

              <Link
                href="/admin/premium-requests"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Premium Requests
              </Link>
            </>
          )}

          {!user && (
            <>
              <Link
                href="/"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Home
              </Link>

              <Link
                href="/pricing"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Pricing
              </Link>

              <Link
                href="/simulator"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Simulator
              </Link>

              <Link
                href="/support"
                className="text-sm font-medium text-slate-700 transition hover:text-blue-500 dark:text-slate-300"
              >
                Support
              </Link>
            </>
          )}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <ThemeToggle />

          {!user ? (
            <>
              <Link href="/login">
                <Button
                  variant="outline"
                  className="rounded-xl border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900"
                >
                  Login
                </Button>
              </Link>

              <Link href="/register">
                <Button className="rounded-xl bg-blue-500 text-white hover:bg-blue-600">
                  Register
                </Button>
              </Link>
            </>
          ) : isAdmin ? (
            <>
              <Link href="/admin/dashboard">
                <Button
                  variant="outline"
                  className="rounded-xl border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900"
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Admin Panel
                </Button>
              </Link>

              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/settings">
                <Button
                  variant="outline"
                  className="rounded-xl border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </Link>

              <LogoutButton />
            </>
          )}
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="rounded-xl border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[90%] border-slate-200 bg-white p-0 text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white sm:max-w-sm"
            >
              <div className="flex h-full flex-col">
                <SheetHeader className="border-b border-slate-200 px-6 py-5 dark:border-slate-800">
                  <SheetTitle className="text-left text-lg font-semibold">
                    IELTS <span className="text-blue-500">Prepa</span>
                  </SheetTitle>
                  <p className="text-left text-sm text-slate-500 dark:text-slate-400">
                    {!user
                      ? "AI-powered IELTS preparation platform"
                      : isAdmin
                      ? "Admin control panel"
                      : `Welcome, ${user.fullName}`}
                  </p>
                </SheetHeader>

                <div className="flex-1 px-6 py-6">
                  <div className="space-y-3">
                    {!user && (
                      <>
                        <Link
                          href="/"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Home
                        </Link>

                        <Link
                          href="/pricing"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Pricing
                        </Link>

                        <Link
                          href="/simulator"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Simulator
                        </Link>

                        <Link
                          href="/support"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Support
                        </Link>
                      </>
                    )}

                    {user && !isAdmin && (
                      <>
                        <Link
                          href="/dashboard"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Dashboard
                        </Link>

                        <Link
                          href="/simulator"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Simulator
                        </Link>

                        <Link
                          href="/pricing"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Pricing
                        </Link>

                        <Link
                          href="/support"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Support
                        </Link>

                        <Link
                          href="/settings"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Settings
                        </Link>
                      </>
                    )}

                    {user && isAdmin && (
                      <>
                        <Link
                          href="/admin/dashboard"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Admin Dashboard
                        </Link>

                        <Link
                          href="/admin/users"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Users
                        </Link>

                        <Link
                          href="/admin/premium-requests"
                          className="block rounded-2xl border border-slate-200 px-4 py-3 text-base font-medium transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                        >
                          Premium Requests
                        </Link>
                      </>
                    )}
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
                  {!user ? (
                    <div className="grid grid-cols-1 gap-3">
                      <Link href="/login">
                        <Button
                          variant="outline"
                          className="w-full rounded-2xl border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900"
                        >
                          <LogIn className="mr-2 h-4 w-4" />
                          Login
                        </Button>
                      </Link>

                      <Link href="/register">
                        <Button className="w-full rounded-2xl bg-blue-500 text-white hover:bg-blue-600">
                          <UserPlus className="mr-2 h-4 w-4" />
                          Register
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <LogoutButton />
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}