"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, Clock3, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const readingPassage = {
  title: "The Growth of Urban Farming",
  text: `
Urban farming has become increasingly popular in many cities around the world. 
As populations continue to grow and available land becomes more limited, people are looking for creative ways to produce food locally. 
Urban farming includes rooftop gardens, community gardens, and indoor vertical farms.

One major advantage of urban farming is that it reduces the distance food needs to travel from farm to consumer. 
This can lower transportation costs and reduce environmental pollution. 
It also allows city residents to access fresher produce, often at lower prices.

Another benefit is the educational value of urban farming. 
Schools and local organizations often use community gardens to teach children and adults about nutrition, sustainability, and food production. 
These projects can also strengthen social ties by bringing neighbors together.

However, urban farming also faces several challenges. 
Space in cities is expensive, and soil quality is not always suitable for growing crops. 
In addition, some urban farms require advanced technology and significant investment, especially indoor farms that rely on artificial lighting and climate control.

Despite these difficulties, experts believe that urban farming will continue to expand. 
As technology improves and awareness of sustainable food systems grows, cities may play a larger role in producing their own food in the future.
`,
};

const readingQuestions = [
  {
    id: 1,
    type: "multiple-choice",
    question: "What is one major advantage of urban farming mentioned in the passage?",
    options: [
      "It completely replaces traditional farming",
      "It reduces transportation distance for food",
      "It makes all food free for city residents",
      "It eliminates the need for technology",
    ],
    answer: "It reduces transportation distance for food",
  },
  {
    id: 2,
    type: "true-false-not-given",
    question: "Urban farming always produces cheaper food than traditional farming.",
    options: ["True", "False", "Not Given"],
    answer: "False",
  },
  {
    id: 3,
    type: "short-answer",
    question: "Name one place where urban farming can take place.",
    answerKeywords: ["rooftop", "community garden", "indoor", "vertical farm"],
  },
  {
    id: 4,
    type: "multiple-choice",
    question: "Why are schools interested in urban farming projects?",
    options: [
      "To replace all science lessons",
      "To increase city taxes",
      "To teach about nutrition and sustainability",
      "To reduce classroom sizes",
    ],
    answer: "To teach about nutrition and sustainability",
  },
  {
    id: 5,
    type: "true-false-not-given",
    question: "All urban farms use artificial lighting.",
    options: ["True", "False", "Not Given"],
    answer: "False",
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

export default function ReadingSimulator() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const [isRunning, setIsRunning] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  const score = useMemo(() => {
    let total = 0;

    readingQuestions.forEach((question) => {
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

      const res = await fetch("/api/reading/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          passageTitle: readingPassage.title,
          score,
          totalQuestions: readingQuestions.length,
          answers,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error || "Failed to submit reading test.");
        return;
      }

      setIsSubmitted(true);
      setIsRunning(false);
      setSubmitMessage("Your reading test has been saved successfully.");
    } catch (error) {
      setSubmitError("Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setTimeLeft(60 * 60);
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
              <BookOpen className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">{readingPassage.title}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Read the passage carefully and answer the questions below.
              </p>
            </div>
          </div>

          <div className="whitespace-pre-line rounded-2xl bg-slate-50 p-5 text-sm leading-8 text-slate-700 dark:bg-slate-950 dark:text-slate-300">
            {readingPassage.text}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-start gap-3">
            <div className="rounded-2xl bg-violet-100 p-3 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
              <FileText className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">Questions</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Answer all questions based on the passage.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {readingQuestions.map((question) => (
              <div
                key={question.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  Question {question.id}
                </p>

                <h3 className="mt-2 text-base font-semibold">
                  {question.question}
                </h3>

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
              60 minutes
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">Reading Progress</h2>

          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <p>
              Answered Questions:{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {Object.keys(answers).filter((key) => answers[Number(key)]).length}
              </span>{" "}
              / {readingQuestions.length}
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
                    {score} / {readingQuestions.length}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">Reading Tips</h2>

          <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
            <p>Read the passage quickly first to understand the general idea.</p>
            <p>Look for keywords in both the question and the passage.</p>
            <p>Manage your time carefully and avoid spending too long on one question.</p>
          </div>
        </div>
      </div>
    </div>
  );
}