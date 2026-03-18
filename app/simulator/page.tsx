import Link from "next/link";
import {
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  Lock,
  Crown,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/Footer";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

const user = await getCurrentUser();

if (!user) {
  redirect("/login");
}

if (user.email === process.env.ADMIN_EMAIL) {
  redirect("/admin/dashboard");
}

const modules = [
  {
    title: "Listening Simulator",
    description:
      "Practice timed listening sections with realistic IELTS-style audio tasks.",
    icon: Headphones,
    href: "/simulator/listening",
  },
  {
    title: "Reading Simulator",
    description:
      "Train with exam-style passages, timed questions, and structured review.",
    icon: BookOpen,
    href: "/simulator/reading",
  },
  {
    title: "Writing Simulator",
    description:
      "Work on Task 1 and Task 2 with AI feedback and score estimation.",
    icon: PenTool,
    href: "/simulator/writing",
  },
  {
    title: "Speaking Simulator",
    description:
      "Prepare speaking answers and receive structured AI-powered feedback.",
    icon: Mic,
    href: "/simulator/speaking",
  },
];

const premiumFeatures = [
  "Full access to all IELTS simulator modules",
  "Writing Task 1 and Task 2 AI correction",
  "Speaking analysis and structured feedback",
  "Progress tracking and band score prediction",
];

export default async function SimulatorPage() {
  const user = await getCurrentUser();

  const hasPremiumAccess =
    user?.subscription?.plan === "PREMIUM" &&
    user?.subscription?.status === "ACTIVE";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <AppNavbar />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400">
            <Lock className="h-4 w-4" />
            Premium Access Required
          </div>

          <h1 className="mt-6 text-3xl font-bold sm:text-4xl md:text-5xl">
            IELTS Simulator
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
            The simulator is available for subscribed users only. Upgrade your
            plan to unlock Listening, Reading, Writing, and Speaking practice.
          </p>
        </div>

        <section className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
  {modules.map((module) => {
    const Icon = module.icon;

    return (
      <Link
        key={module.title}
        href={hasPremiumAccess ? module.href : "/pricing"}
        className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          <Lock className="h-4 w-4" />
        </div>

        <div className="inline-flex rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          <Icon className="h-6 w-6" />
        </div>

        <h2 className="mt-5 text-xl font-semibold">{module.title}</h2>

        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
          {module.description}
        </p>

        <div className="mt-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Lock className="h-3.5 w-3.5" />
            {hasPremiumAccess ? "Available" : "Locked"}
          </span>
        </div>
      </Link>
    );
  })}
</section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-amber-100 p-3 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                <Crown className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Unlock Premium Access</h2>
                <p className="mt-1 text-slate-600 dark:text-slate-400">
                  Access the full IELTS simulator with one active subscription.
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {premiumFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-500" />
                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/pricing">
                <Button className="w-full rounded-xl bg-blue-500 text-white hover:bg-blue-600 sm:w-auto">
                  View Pricing
                </Button>
              </Link>

              <Link href="/dashboard">
                <Button variant="outline" className="w-full rounded-xl sm:w-auto">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-600 to-indigo-600 p-8 text-white shadow-sm dark:border-slate-800">
            <h2 className="text-2xl font-bold">
              What you unlock with a subscription
            </h2>

            <p className="mt-4 leading-8 text-blue-100">
              Premium users get access to a structured IELTS preparation
              experience with realistic simulator modules and AI-driven
              corrections.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-blue-100">Listening</p>
                <p className="mt-2 text-xl font-semibold">Timed practice mode</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-blue-100">Reading</p>
                <p className="mt-2 text-xl font-semibold">Passage-based training</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-blue-100">Writing</p>
                <p className="mt-2 text-xl font-semibold">AI score estimation</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-blue-100">Speaking</p>
                <p className="mt-2 text-xl font-semibold">Structured AI feedback</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}