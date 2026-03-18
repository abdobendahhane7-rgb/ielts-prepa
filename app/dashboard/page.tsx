import Link from "next/link";
import {
  PenTool,
  BookOpen,
  Headphones,
  Mic,
  Crown,
  Clock3,
  FileText,
  BarChart3,
} from "lucide-react";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/Footer";
import { requireStudentUser } from "@/lib/session";
import { Button } from "@/components/ui/button";

const simulatorModules = [
  {
    title: "Writing",
    description: "Practice Task 1 and Task 2 with timer, editor, and AI feedback.",
    href: "/simulator/writing",
    icon: PenTool,
  },
  {
    title: "Reading",
    description: "Read passages, answer questions, and get instant scoring.",
    href: "/simulator/reading",
    icon: BookOpen,
  },
  {
    title: "Listening",
    description: "Complete audio-based tasks with timed questions and scoring.",
    href: "/simulator/listening",
    icon: Headphones,
  },
  {
    title: "Speaking",
    description: "Record speaking responses for Parts 1, 2, and 3.",
    href: "/simulator/speaking",
    icon: Mic,
  },
];

const historyLinks = [
  {
    title: "Writing History",
    href: "/dashboard/writing",
    icon: FileText,
  },
  {
    title: "Reading History",
    href: "/dashboard/reading",
    icon: BookOpen,
  },
  {
    title: "Listening History",
    href: "/dashboard/listening",
    icon: Headphones,
  },
];

export default async function DashboardPage() {
  const user = await requireStudentUser();

  const currentPlan = user.subscription?.plan ?? "FREE";
  const subscriptionStatus = user.subscription?.status ?? "INACTIVE";

  const hasPremiumAccess =
    currentPlan === "PREMIUM" && subscriptionStatus === "ACTIVE";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <AppNavbar />

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
                Dashboard
              </p>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                Welcome back, {user.fullName}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-400">
                Continue your IELTS preparation with simulator modules, saved
                attempts, and progress tools.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/simulator">
                <Button className="rounded-xl bg-blue-500 text-white hover:bg-blue-600">
                  Open Simulator
                </Button>
              </Link>

              <Link href="/settings">
                <Button variant="outline" className="rounded-xl">
                  Account Settings
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <BarChart3 className="h-6 w-6" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">Simulator Modules</h2>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                      Access your IELTS practice modules from one place.
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {simulatorModules.map((module) => {
                    const Icon = module.icon;

                    return (
                      <div
                        key={module.title}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950"
                      >
                        <div className="flex items-start gap-3">
                          <div className="rounded-2xl bg-white p-3 text-blue-600 shadow-sm dark:bg-slate-900 dark:text-blue-400">
                            <Icon className="h-5 w-5" />
                          </div>

                          <div className="flex-1">
                            <h3 className="text-lg font-semibold">{module.title}</h3>
                            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                              {module.description}
                            </p>

                            <div className="mt-4">
                              <Link href={module.href}>
                                <Button
                                  variant="outline"
                                  className="rounded-xl"
                                  disabled={!hasPremiumAccess}
                                >
                                  Open {module.title}
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!hasPremiumAccess && (
                  <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">
                    Your premium access is currently locked. Upgrade your plan to
                    unlock all simulator modules.
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-violet-100 p-3 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                    <FileText className="h-6 w-6" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">Practice History</h2>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                      Open your saved attempts and review your previous results.
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {historyLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
                      >
                        <div className="rounded-2xl bg-white p-3 text-blue-600 shadow-sm dark:bg-slate-900 dark:text-blue-400 w-fit">
                          <Icon className="h-5 w-5" />
                        </div>

                        <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                          View saved attempts and details.
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <Crown className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Subscription</h2>
                </div>

                <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Plan:
                    </span>{" "}
                    {currentPlan}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Status:
                    </span>{" "}
                    {subscriptionStatus}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Access:
                    </span>{" "}
                    {hasPremiumAccess ? "Premium Enabled" : "Premium Locked"}
                  </p>
                </div>

                <div className="mt-6">
                  <Link href="/pricing">
                    <Button className="w-full rounded-xl bg-blue-500 text-white hover:bg-blue-600">
                      {hasPremiumAccess ? "Manage Plan" : "Upgrade Plan"}
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-amber-100 p-3 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                    <Clock3 className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Quick Start</h2>
                </div>

                <div className="mt-5 space-y-3">
                  <Link href="/simulator/writing" className="block">
                    <Button
                      variant="outline"
                      className="w-full rounded-xl justify-start"
                      disabled={!hasPremiumAccess}
                    >
                      Start Writing Practice
                    </Button>
                  </Link>

                  <Link href="/simulator/reading" className="block">
                    <Button
                      variant="outline"
                      className="w-full rounded-xl justify-start"
                      disabled={!hasPremiumAccess}
                    >
                      Start Reading Practice
                    </Button>
                  </Link>

                  <Link href="/simulator/listening" className="block">
                    <Button
                      variant="outline"
                      className="w-full rounded-xl justify-start"
                      disabled={!hasPremiumAccess}
                    >
                      Start Listening Practice
                    </Button>
                  </Link>

                  <Link href="/simulator/speaking" className="block">
                    <Button
                      variant="outline"
                      className="w-full rounded-xl justify-start"
                      disabled={!hasPremiumAccess}
                    >
                      Start Speaking Practice
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white shadow-sm dark:border-slate-800">
                <h2 className="text-xl font-bold">Next Improvement</h2>
                <p className="mt-3 text-sm leading-7 text-blue-100">
                  The next upgrade step is to save speaking attempts and connect
                  them to AI transcription and speaking evaluation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}