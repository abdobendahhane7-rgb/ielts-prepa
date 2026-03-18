"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock3, Headphones, FileAudio } from "lucide-react";

const listeningTest = {
  title: "Student Accommodation Inquiry",
  audioUrl: "/audio/listening-sample.mp3",
  instructions:
    "Listen to the conversation and answer Questions 1–5. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer where appropriate.",
};

const listeningQuestions = [
  {
    id: 1,
    type: "short-answer",
    question: "What type of accommodation is the student looking for?",
    answerKeywords: ["apartment", "flat"],
  },
  {
    id: 2,
    type: "short-answer",
    question: "How many bedrooms does the student need?",
    answerKeywords: ["2", "two"],
  },
  {
    id: 3,
    type: "multiple-choice",
    question: "What is included in the rent?",
    options: ["Electricity only", "Internet only", "Internet and water", "Parking"],
    answer: "Internet and water",
  },
  {
    id: 4,
    type: "true-false-not-given",
    question: "The accommodation is available immediately.",
    options: ["True", "False", "Not Given"],
    answer: "False",
  },
  {
    id: 5,
    type: "short-answer",
    question: "What is the monthly rent?",
    answerKeywords: ["450", "450 dollars", "$450"],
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

function normalizeText(text: string) {
  return text.trim().toLowerCase();
}

export default function ListeningSimulator() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isRunning, setIsRunning] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  const score = useMemo(() => {
    let total = 0;

    listeningQuestions.forEach((question) => {
      const userAnswer = answers[question.id];

      if (!userAnswer) return;

      if (question.type === "short-answer") {
        const normalized = normalizeText(userAnswer);

        if (
          question.answerKeywords?.some((keyword) =>
            normalized.includes(normalizeText(keyword))
          )
        ) {
          total += 1;
        }
      } else {
        if (normalizeText(userAnswer) === normalizeText(question.answer || "")) {
          total += 1;
        }
      }
    });

    return total;
  }, [answers]);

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

  const handleAnswerChange = (questionId: number, value: string) => {
    if (isSubmitted) return;

    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleSubmit = async () => {
    setSubmitError("");
    setSubmitMessage("");

    try {
      setSubmitting(true);

      const res = await fetch("/api/listening/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          testTitle: listeningTest.title,
          score,
          totalQuestions: listeningQuestions.length,
          answers,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error || "Failed to submit listening test.");
        return;
      }

      setIsSubmitted(true);
      setIsRunning(false);
      setSubmitMessage("Your listening test has been saved successfully.");
    } catch (error) {
      setSubmitError("Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setTimeLeft(30 * 60);
    setIsRunning(true);
    setIsSubmitted(false);
    setSubmitError("");
    setSubmitMessage("");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-start gap-3">
            <div className="rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Headphones className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">{listeningTest.title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {listeningTest.instructions}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400">
              <FileAudio className="h-4 w-4" />
              Listening Audio
            </div>

            <audio controls className="w-full">
              <source src={listeningTest.audioUrl} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>

            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Put your sample MP3 file inside: public/audio/listening-sample.mp3
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-start gap-3">
            <div className="rounded-2xl bg-violet-100 p-3 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
              <FileAudio className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">Questions</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Answer all questions while listening.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {listeningQuestions.map((question) => (
              <div
                key={question.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  Question {question.id}
                </p>

                <h3 className="mt-2 text-base font-semibold">{question.question}</h3>

                <div className="mt-4">
                  {question.type === "short-answer" ? (
                    <input
                      type="text"
                      value={answers[question.id] || ""}
                      onChange={(e) =>
                        handleAnswerChange(question.id, e.target.value)
                      }
                      disabled={isSubmitted}
                      placeholder="Type your answer"
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
                    />
                  ) : (
                    <div className="space-y-3">
                      {question.options?.map((option) => (
                        <label
                          key={option}
                          className="flex cursor-pointer items-center gap-3 text-sm"
                        >
                          <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={option}
                            checked={answers[question.id] === option}
                            onChange={(e) =>
                              handleAnswerChange(question.id, e.target.value)
                            }
                            disabled={isSubmitted}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {isSubmitted && (
                  <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-800 dark:bg-slate-900">
                    <span className="font-semibold">Correct Answer: </span>
                    {"answer" in question && question.answer
                      ? question.answer
                      : question.answerKeywords?.join(" / ")}
                  </div>
                )}
              </div>
            ))}
          </div>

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

          <div className="mt-6 flex flex-wrap gap-3">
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
                  {submitting ? "Submitting..." : "Submit Answers"}
                </Button>
              </>
            ) : (
              <Button
                type="button"
                className="rounded-xl bg-blue-500 text-white hover:bg-blue-600"
                onClick={handleRestart}
              >
                Restart Test
              </Button>
            )}
          </div>
        </div>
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

          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            Recommended time:{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              30 minutes
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">Listening Progress</h2>

          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <p>
              Answered Questions:{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {Object.keys(answers).filter((key) => answers[Number(key)]).length}
              </span>{" "}
              / {listeningQuestions.length}
            </p>

            {isSubmitted && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold">Test Submitted</span>
                </div>

                <p className="mt-3 text-sm">
                  Your score:{" "}
                  <span className="font-bold">
                    {score} / {listeningQuestions.length}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">Listening Tips</h2>

          <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
            <p>Read the questions before playing the audio if possible.</p>
            <p>Focus on keywords, numbers, names, and changes in meaning.</p>
            <p>Stay calm if you miss one answer and move on quickly.</p>
          </div>
        </div>
      </div>
    </div>
  );
}