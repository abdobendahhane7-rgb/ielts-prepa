import Link from "next/link";
import { notFound } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { requireStudentUser } from "@/lib/session";

export default async function ListeningSubmissionDetailsPage({
  params,
}: {
  params: Promise<{ submissionId: string }>;
}) {
  const user = await requireStudentUser();
  const { submissionId } = await params;

  const submission = await prisma.listeningSubmission.findUnique({
    where: {
      id: submissionId,
    },
  });

  if (!submission || submission.userId !== user.id) {
    notFound();
  }

  const parsedAnswers = submission.answersJson
    ? JSON.parse(submission.answersJson)
    : {};

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <AppNavbar />

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <Link
              href="/dashboard/listening"
              className="text-sm font-medium text-blue-500 hover:underline"
            >
              ← Back to Listening History
            </Link>
          </div>

          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h1 className="text-3xl font-bold">{submission.testTitle}</h1>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Score
                  </p>
                  <p className="mt-2 text-xl font-bold">{submission.score}</p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Total Questions
                  </p>
                  <p className="mt-2 text-xl font-bold">
                    {submission.totalQuestions}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Submitted
                  </p>
                  <p className="mt-2 text-xl font-bold">
                    {new Date(submission.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-2xl font-bold">Your Answers</h2>

              <div className="mt-6 space-y-4">
                {Object.keys(parsedAnswers).length === 0 ? (
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    No answers found.
                  </p>
                ) : (
                  Object.entries(parsedAnswers).map(([questionId, answer]) => (
                    <div
                      key={questionId}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Question {questionId}
                      </p>
                      <p className="mt-2 font-medium">
                        {String(answer) || "No answer"}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}