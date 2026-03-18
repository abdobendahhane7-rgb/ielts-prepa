import Link from "next/link";
import { notFound } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { requireStudentUser } from "@/lib/session";

export default async function WritingSubmissionDetailsPage({
  params,
}: {
  params: Promise<{ submissionId: string }>;
}) {
  const user = await requireStudentUser();
  const { submissionId } = await params;

  const submission = await prisma.writingSubmission.findUnique({
    where: {
      id: submissionId,
    },
  });

  if (!submission || submission.userId !== user.id) {
    notFound();
  }

  const parsedFeedback = submission.aiFeedback
    ? JSON.parse(submission.aiFeedback)
    : null;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <AppNavbar />

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <Link
              href="/dashboard/writing"
              className="text-sm font-medium text-blue-500 hover:underline"
            >
              ← Back to Writing History
            </Link>
          </div>

          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h1 className="text-3xl font-bold">{submission.taskType}</h1>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Word Count
                  </p>
                  <p className="mt-2 text-xl font-bold">{submission.wordCount}</p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    AI Status
                  </p>
                  <p className="mt-2 text-xl font-bold">{submission.aiStatus}</p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Band Score
                  </p>
                  <p className="mt-2 text-xl font-bold">
                    {submission.aiBandScore ?? "-"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-2xl font-bold">Prompt</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {submission.prompt}
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-2xl font-bold">Your Response</h2>
              <div className="mt-4 whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                {submission.response}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-2xl font-bold">AI Feedback</h2>

              {parsedFeedback ? (
                <div className="mt-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold">Summary</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {parsedFeedback.summaryFeedback}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">Strengths</h3>
                    <div className="mt-3 space-y-2">
                      {parsedFeedback.strengths?.map(
                        (item: string, index: number) => (
                          <div
                            key={index}
                            className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                          >
                            {item}
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">Improvements</h3>
                    <div className="mt-3 space-y-2">
                      {parsedFeedback.improvements?.map(
                        (item: string, index: number) => (
                          <div
                            key={index}
                            className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300"
                          >
                            {item}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                  No AI feedback available yet.
                </p>
              )}
            </div>

            {submission.aiCorrectedSample && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-2xl font-bold">Corrected Sample</h2>
                <div className="mt-4 whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                  {submission.aiCorrectedSample}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}