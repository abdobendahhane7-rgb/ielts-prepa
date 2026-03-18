import Link from "next/link";
import {
  Facebook,
  Instagram,
  Youtube,
  Globe,
  FileText,
  Mic,
  PenTool,
  Headphones,
  Shield,
  LogIn,
  UserPlus,
  Music2,
  LifeBuoy,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import { getCurrentUser } from "@/lib/session";
import LogoutButton from "@/components/LogoutButton";

export default async function Footer() {
  const user = await getCurrentUser();

  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          {/* Pages */}
          <div>
            <h3 className="text-2xl font-bold">Pages</h3>

            <div className="mt-6 space-y-4 text-sm">
              <Link
                href="/"
                className="flex items-center gap-3 text-slate-600 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-400"
              >
                <Globe className="h-4 w-4" />
                <span>Home</span>
              </Link>

              <Link
                href="/simulator/reading"
                className="flex items-center gap-3 text-slate-600 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-400"
              >
                <FileText className="h-4 w-4" />
                <span>Reading</span>
              </Link>

              <Link
                href="/simulator/listening"
                className="flex items-center gap-3 text-slate-600 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-400"
              >
                <Headphones className="h-4 w-4" />
                <span>Listening</span>
              </Link>

              <Link
                href="/simulator/writing"
                className="flex items-center gap-3 text-slate-600 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-400"
              >
                <PenTool className="h-4 w-4" />
                <span>Writing</span>
              </Link>

              <Link
                href="/simulator/speaking"
                className="flex items-center gap-3 text-slate-600 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-400"
              >
                <Mic className="h-4 w-4" />
                <span>Speaking</span>
              </Link>

              <Link
                href="/support"
                className="flex items-center gap-3 text-slate-600 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-400"
              >
                <LifeBuoy className="h-4 w-4" />
                <span>Support</span>
              </Link>

              <Link
                href="/privacy-policy"
                className="flex items-center gap-3 text-slate-600 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-400"
              >
                <Shield className="h-4 w-4" />
                <span>Privacy Policy</span>
              </Link>

              <Link
                href="/terms"
                className="flex items-center gap-3 text-slate-600 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-400"
              >
                <Shield className="h-4 w-4" />
                <span>Terms of Service</span>
              </Link>
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-2xl font-bold">Account</h3>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              {!user ? (
                <div className="space-y-4">
                  <Link
                    href="/login"
                    className="flex items-center gap-3 text-lg font-semibold text-slate-700 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-200"
                  >
                    <LogIn className="h-5 w-5" />
                    <span>Login</span>
                  </Link>

                  <Link
                    href="/register"
                    className="flex items-center gap-3 text-lg font-semibold text-slate-700 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-200"
                  >
                    <UserPlus className="h-5 w-5" />
                    <span>Register</span>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 text-lg font-semibold text-slate-700 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-200"
                  >
                    <LayoutDashboard className="h-5 w-5" />
                    <span>Dashboard</span>
                  </Link>

                  <Link
                    href="/settings"
                    className="flex items-center gap-3 text-lg font-semibold text-slate-700 transition hover:translate-x-1 hover:text-blue-500 dark:text-slate-200"
                  >
                    <Settings className="h-5 w-5" />
                    <span>Settings</span>
                  </Link>

                  <div className="pt-2">
                    <LogoutButton />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-2xl font-bold">Our Social Media</h3>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white transition hover:scale-105"
              >
                <Youtube className="h-5 w-5" />
              </a>

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white transition hover:scale-105"
              >
                <Facebook className="h-5 w-5" />
              </a>

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-500 text-white transition hover:scale-105"
              >
                <Instagram className="h-5 w-5" />
              </a>

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition hover:scale-105"
              >
                <Music2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-2xl font-bold">About IELTS Prepa</h3>

            <p className="mt-6 max-w-sm text-base leading-8 text-slate-600 dark:text-slate-400">
              IELTS Prepa is a modern preparation platform built to help students
              improve their Listening, Reading, Writing, and Speaking skills with
              structured practice, AI feedback, and realistic exam simulation.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-sm text-slate-600 sm:px-6 md:flex-row lg:px-8 dark:text-slate-400">
          <p>
            <span className="font-semibold text-slate-900 dark:text-white">
              IELTS Prepa
            </span>{" "}
            © 2026. All rights reserved.
          </p>

          <p>AI-powered IELTS preparation platform.</p>
        </div>
      </div>
    </footer>
  );
}