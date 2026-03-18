import Link from "next/link";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { requireStudentUser } from "@/lib/session";
import { Button } from "@/components/ui/button";

export default async function WritingHistoryPage() {
  const user = await requireStudentUser();

  const submissions = await prisma.writingSubmission.findMany({
    where: {
      userId: user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <AppNavbar />

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
                Dashboard
              </p>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                Writing History
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Review your previous IELTS writing submissions and AI feedback.
              </p>
            </div>

            <Link href="/simulator/writing">
              <Button className="rounded-xl bg-blue-500 text-white hover:bg-blue-600">
                New Writing Task
              </Button>
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold">Task</th>
                    <th className="px-6 py-4 text-sm font-semibold">Word Count</th>
                    <th className="px-6 py-4 text-sm font-semibold">AI Status</th>
                    <th className="px-6 py-4 text-sm font-semibold">Band Score</th>
                    <th className="px-6 py-4 text-sm font-semibold">Submitted</th>
                    <th className="px-6 py-4 text-sm font-semibold">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {submissions.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-8 text-center text-sm text-slate-600 dark:text-slate-400"
                      >
                        No writing submissions found yet.
                      </td>
                    </tr>
                  ) : (
                    submissions.map((submission) => (
                      <tr
                        key={submission.id}
                        className="border-b border-slate-200 last:border-0 dark:border-slate-800"
                      >
                        <td className="px-6 py-4 font-medium">
                          {submission.taskType}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                          {submission.wordCount}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              submission.aiStatus === "COMPLETED"
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                                : submission.aiStatus === "PROCESSING"
                                ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                                : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            }`}
                          >
                            {submission.aiStatus}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                          {submission.aiBandScore ?? "-"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                          {new Date(submission.createdAt).toLocaleDateString()}
                        </td>

                        <td className="px-6 py-4">
                          <Link
                            href={`/dashboard/writing/${submission.id}`}
                            className="text-sm font-medium text-blue-500 hover:underline"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}