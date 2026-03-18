"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock3, FileText, PenTool, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const writingTasks = [
  {
    id: "task1",
    title: "Task 1",
    recommendedTime: 20,
    minimumWords: 150,
    prompt:
      "The chart below shows the percentage of households in owned and rented accommodation in England and Wales between 1918 and 2011. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  },
  {
    id: "task2",
    title: "Task 2",
    recommendedTime: 40,
    minimumWords: 250,
    prompt:
      "Some people think that children should begin learning a foreign language at primary school rather than secondary school. Discuss the advantages and disadvantages and give your opinion.",
  },
];

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

type AiFeedbackData = {
  overallBand: number;
  summaryFeedback: string;
  strengths: string[];
  improvements: string[];
  correctedSample: string;
};

export default function WritingSimulator() {
  const [selectedTaskId, setSelectedTaskId] = useState("task2");
  const [essay, setEssay] = useState("");

  const [timeLeft, setTimeLeft] = useState(40 * 60);
  const [isRunning, setIsRunning] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  const [submissionId, setSubmissionId] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiResult, setAiResult] = useState<AiFeedbackData | null>(null);

  const selectedTask = useMemo(() => {
    return (
      writingTasks.find((task) => task.id === selectedTaskId) ?? writingTasks[1]
    );
  }, [selectedTaskId]);

  useEffect(() => {
    setEssay("");
    setIsSubmitted(false);
    setSubmitError("");
    setSubmitMessage("");
    setSubmissionId("");
    setAiError("");
    setAiResult(null);
    setIsRunning(true);
    setTimeLeft(selectedTask.recommendedTime * 60);
  }, [selectedTask]);

  useEffect(() => {
    if (!isRunning || isSubmitted) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isSubmitted]);

  const wordCount = useMemo(() => {
    return essay.trim() ? essay.trim().split(/\s+/).length : 0;
  }, [essay]);

  const handleSubmit = async () => {
    setSubmitError("");
    setSubmitMessage("");
    setAiError("");
    setAiResult(null);

    if (!essay.trim()) {
      setSubmitError("Please write your response before submitting.");
      return;
    }

    try {
      setSubmitting(true);

      const res = await fetch("/api/writing/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          taskType: selectedTask.title,
          prompt: selectedTask.prompt,
          response: essay,
          wordCount,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error || "Failed to submit writing.");
        return;
      }

      setSubmissionId(data.submission.id);
      setIsSubmitted(true);
      setIsRunning(false);
      setSubmitMessage("Your writing has been saved successfully.");
    } catch (error) {
      setSubmitError("Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGetAiFeedback = async () => {
    setAiError("");
    setAiResult(null);

    if (!submissionId) {
      setAiError("No writing submission found.");
      return;
    }

    try {
      setAiLoading(true);

      const res = await fetch("/api/writing/ai-correct", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          submissionId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setAiError(data.error || "Failed to generate AI feedback.");
        return;
      }

      setAiResult(data.result);
    } catch (error) {
      setAiError("Something went wrong while generating AI feedback.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleRestart = () => {
    setEssay("");
    setIsSubmitted(false);
    setSubmitError("");
    setSubmitMessage("");
    setSubmissionId("");
    setAiError("");
    setAiResult(null);
    setIsRunning(true);
    setTimeLeft(selectedTask.recommendedTime * 60);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-3">
            {writingTasks.map((task) => {
              const isActive = selectedTaskId === task.id;

              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-500 text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {task.title}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-start gap-3">
            <div className="rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FileText className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">{selectedTask.title} Prompt</h2>

              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {selectedTask.prompt}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-2xl bg-violet-100 p-3 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
              <PenTool className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">Writing Area</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Write your IELTS response below.
              </p>
            </div>
          </div>

          <textarea
            value={essay}
            onChange={(e) => setEssay(e.target.value)}
            disabled={isSubmitted}
            placeholder="Start writing your IELTS essay here..."
            className="min-h-[360px] w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm leading-7 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950"
          />

          {submitError && (
            <p className="mt-4 text-sm font-medium text-red-500">
              {submitError}
            </p>
          )}

          {submitMessage && (
            <p className="mt-4 text-sm font-medium text-emerald-500">
              {submitMessage}
            </p>
          )}

          {aiError && (
            <p className="mt-4 text-sm font-medium text-red-500">{aiError}</p>
          )}

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-600 dark:text-slate-400">
              Word Count:{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {wordCount}
              </span>{" "}
              / Minimum {selectedTask.minimumWords}
            </div>

            <div className="flex flex-wrap gap-3">
              {!isSubmitted ? (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-xl"
                    onClick={() => setIsRunning((prev) => !prev)}
                  >
                    {isRunning ? "Pause Timer" : "Resume Timer"}
                  </Button>

                  <Button
                    type="button"
                    className="rounded-xl bg-blue-500 text-white hover:bg-blue-600"
                    onClick={handleSubmit}
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Writing"}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-xl"
                    onClick={handleGetAiFeedback}
                    disabled={aiLoading}
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    {aiLoading ? "Generating..." : "Get AI Feedback"}
                  </Button>

                  <Button
                    type="button"
                    className="rounded-xl bg-blue-500 text-white hover:bg-blue-600"
                    onClick={handleRestart}
                  >
                    Restart Task
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        {aiResult && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                <Sparkles className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">AI Writing Feedback</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Generated feedback based on your submitted essay.
                </p>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Estimated Band Score
                </p>
                <p className="mt-2 text-3xl font-bold">{aiResult.overallBand}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold">Summary Feedback</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {aiResult.summaryFeedback}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold">Strengths</h3>
                <div className="mt-3 space-y-2">
                  {aiResult.strengths.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold">Improvements</h3>
                <div className="mt-3 space-y-2">
                  {aiResult.improvements.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold">Corrected Sample</h3>
                <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  {aiResult.correctedSample}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-amber-100 p-3 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
              <Clock3 className="h-5 w-5" />
            </div>

            <h2 className="text-xl font-bold">Timer</h2>
          </div>

          <div className="mt-5 rounded-2xl bg-slate-50 p-5 text-center dark:bg-slate-950">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Remaining Time
            </p>

            <p className="mt-2 text-4xl font-bold">{formatTime(timeLeft)}</p>
          </div>

          <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            Recommended time:{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              {selectedTask.recommendedTime} minutes
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">Writing Tips</h2>

          <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
            <p>
              Task 1 requires at least 150 words and focuses on describing data
              clearly.
            </p>

            <p>
              Task 2 requires at least 250 words and focuses on argument
              development and opinion.
            </p>

            <p>
              Use clear paragraphs, varied vocabulary, and correct grammar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}