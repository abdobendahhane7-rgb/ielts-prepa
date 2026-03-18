"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Play, Sparkles, BarChart3, Mic, PenTool } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* background gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.16),transparent_25%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
        {/* Left side */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <Sparkles className="h-4 w-4 text-blue-500" />
            AI-powered IELTS preparation platform
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
            Practice IELTS with
            <span className="text-blue-500"> smarter AI feedback</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
            Train for Listening, Reading, Writing, and Speaking with a modern simulator,
            instant feedback, progress tracking, and band score prediction.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/register">
              <Button className="w-full rounded-2xl bg-blue-500 px-8 py-6 text-white hover:bg-blue-600 sm:w-auto">
                Start Free Trial
              </Button>
            </Link>

            <Link href="/simulator">
              <Button
                variant="outline"
                className="w-full rounded-2xl border-slate-300 bg-white px-8 py-6 text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900 sm:w-auto"
              >
                <Play className="mr-2 h-4 w-4" />
                Explore Simulator
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              AI Writing correction
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              AI Speaking analysis
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Real IELTS simulator
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Band score prediction
            </div>
          </div>
        </div>

        {/* Right side mockup */}
        <div className="relative">
          <div className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">IELTS Dashboard</p>
                  <h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                    Your preparation overview
                  </h3>
                </div>

                <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                  Band 7.5
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-2">
                    <PenTool className="h-4 w-4 text-blue-500" />
                    <p className="text-sm text-slate-500 dark:text-slate-400">Writing</p>
                  </div>
                  <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">7.0</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Better task response
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-2">
                    <Mic className="h-4 w-4 text-violet-500" />
                    <p className="text-sm text-slate-500 dark:text-slate-400">Speaking</p>
                  </div>
                  <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">7.5</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Strong fluency
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-emerald-500" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">Weekly progress</p>
                </div>

                <div className="mt-4 h-3 w-full rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-3 w-[72%] rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                </div>

                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  72% of your weekly target completed
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">Latest AI feedback</p>
                <p className="mt-2 text-base font-medium text-slate-900 dark:text-white">
                  Good coherence and structure. Improve vocabulary range to reach a higher band.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}