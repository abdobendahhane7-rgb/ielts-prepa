"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Clock3,
  Mic,
  PauseCircle,
  PlayCircle,
  Sparkles,
  Square,
  Trash2,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const speakingQuestions = [
  {
    id: "part1",
    part: "Part 1",
    title: "Introduction and Interview",
    prompt: "Do you enjoy studying in the morning or in the evening? Why?",
    recommendedTime: 60,
  },
  {
    id: "part2",
    part: "Part 2",
    title: "Long Turn",
    prompt:
      "Describe a teacher who has had a positive influence on you. You should say who this person is, how you know them, what they taught you, and explain why they influenced you positively.",
    recommendedTime: 120,
  },
  {
    id: "part3",
    part: "Part 3",
    title: "Discussion",
    prompt:
      "Do you think teachers are more important today than they were in the past? Why or why not?",
    recommendedTime: 90,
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

type AiResult = {
  success?: boolean;
  band?: number;
  feedback?: string;
  error?: string;
};

export default function SpeakingSimulator() {
  const [selectedQuestionId, setSelectedQuestionId] = useState("part1");
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(true);

  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);

  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [submissionId, setSubmissionId] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AiResult | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  const selectedQuestion = useMemo(() => {
    return (
      speakingQuestions.find((question) => question.id === selectedQuestionId) ??
      speakingQuestions[0]
    );
  }, [selectedQuestionId]);

  useEffect(() => {
    setTimeLeft(selectedQuestion.recommendedTime);
    setIsRunning(true);
    setIsSubmitted(false);
    setError("");
    setSubmitMessage("");
    setSubmissionId("");
    setAiResult(null);

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    setAudioUrl("");
    setAudioBlob(null);

    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }, [selectedQuestionId]);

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

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      setError("");
      setSubmitMessage("");
      setAiResult(null);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError("Your browser does not support microphone recording.");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });

        if (audioUrl) {
          URL.revokeObjectURL(audioUrl);
        }

        const localUrl = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioUrl(localUrl);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      setError("Microphone access was denied or failed.");
    }
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;

    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  const deleteRecording = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    setAudioUrl("");
    setAudioBlob(null);
    setIsSubmitted(false);
    setSubmitMessage("");
    setSubmissionId("");
    setAiResult(null);
  };

  const handleSubmit = async () => {
    setError("");
    setSubmitMessage("");
    setAiResult(null);

    if (!audioBlob) {
      setError("Please record your speaking response before submitting.");
      return;
    }

    try {
      setSubmitting(true);

      const formData = new FormData();
      formData.append("file", audioBlob, "speaking-response.webm");

      const uploadRes = await fetch("/api/speaking/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        setError(uploadData.error || "Failed to upload audio.");
        return;
      }

      const submitRes = await fetch("/api/speaking/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          partType: selectedQuestion.part,
          prompt: selectedQuestion.prompt,
          audioUrl: uploadData.audioUrl,
          durationSeconds: selectedQuestion.recommendedTime,
        }),
      });

      const submitData = await submitRes.json();

      if (!submitRes.ok) {
        setError(submitData.error || "Failed to submit speaking.");
        return;
      }

      setSubmissionId(submitData.submission.id);
      setIsSubmitted(true);
      setIsRunning(false);
      setSubmitMessage("Your speaking response has been uploaded and saved successfully.");
    } catch {
      setError("Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGetAI = async () => {
    if (!submissionId) {
      setError("No speaking submission found.");
      return;
    }

    try {
      setAiLoading(true);
      setError("");

      const res = await fetch("/api/speaking/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ submissionId }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "AI speaking evaluation failed.");
        return;
      }

      setAiResult(data);
    } catch {
      setError("AI failed.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleRestartQuestion = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    setAudioUrl("");
    setAudioBlob(null);
    setError("");
    setSubmitMessage("");
    setIsSubmitted(false);
    setIsRunning(true);
    setTimeLeft(selectedQuestion.recommendedTime);
    setSubmissionId("");
    setAiResult(null);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-3">
            {speakingQuestions.map((question) => {
              const isActive = selectedQuestionId === question.id;

              return (
                <button
                  key={question.id}
                  type="button"
                  onClick={() => setSelectedQuestionId(question.id)}
                  className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-500 text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {question.part}
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-500">
              {selectedQuestion.part}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{selectedQuestion.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
              {selectedQuestion.prompt}
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-2xl bg-red-100 p-3 text-red-600 dark:bg-red-500/10 dark:text-red-400">
              <Mic className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">Speaking Recorder</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Record your answer for this speaking task.
              </p>
            </div>
          </div>

          {error && (
            <p className="mb-4 text-sm font-medium text-red-500">{error}</p>
          )}

          {submitMessage && (
            <p className="mb-4 text-sm font-medium text-emerald-500">
              {submitMessage}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            {!isRecording ? (
              <Button
                type="button"
                className="rounded-xl bg-red-500 text-white hover:bg-red-600"
                onClick={startRecording}
                disabled={isSubmitted}
              >
                <Mic className="mr-2 h-4 w-4" />
                Start Recording
              </Button>
            ) : (
              <Button
                type="button"
                className="rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                onClick={stopRecording}
              >
                <Square className="mr-2 h-4 w-4" />
                Stop Recording
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              className="rounded-xl"
              onClick={() => setIsRunning((prev) => !prev)}
            >
              <PauseCircle className="mr-2 h-4 w-4" />
              {isRunning ? "Pause Timer" : "Resume Timer"}
            </Button>

            {!isSubmitted ? (
              <Button
                type="button"
                className="rounded-xl bg-blue-500 text-white hover:bg-blue-600"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? "Uploading..." : "Submit Speaking"}
              </Button>
            ) : (
              <Button
                type="button"
                className="rounded-xl bg-blue-500 text-white hover:bg-blue-600"
                onClick={handleRestartQuestion}
              >
                Retry Question
              </Button>
            )}
          </div>

          {audioUrl && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <Volume2 className="h-4 w-4" />
                Recorded Answer
              </div>

              <audio controls className="w-full">
                <source src={audioUrl} type="audio/webm" />
                Your browser does not support the audio element.
              </audio>

              <div className="mt-4 flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl"
                  onClick={() => {
                    const audio = new Audio(audioUrl);
                    audio.play();
                  }}
                >
                  <PlayCircle className="mr-2 h-4 w-4" />
                  Play Recording
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl"
                  onClick={deleteRecording}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Recording
                </Button>
              </div>
            </div>
          )}

          {isSubmitted && (
            <div className="mt-6 space-y-4">
              <Button
                type="button"
                onClick={handleGetAI}
                className="rounded-xl bg-purple-600 text-white hover:bg-purple-700"
                disabled={aiLoading}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {aiLoading ? "Analyzing..." : "Get AI Feedback"}
              </Button>

              {aiResult && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-lg font-bold">
                    Band Score: {aiResult.band ?? "-"}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {aiResult.feedback}
                  </p>
                </div>
              )}
            </div>
          )}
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
              {selectedQuestion.recommendedTime} seconds
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">Speaking Tips</h2>

          <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
            <p>Speak clearly and try to organize your ideas logically.</p>
            <p>Use varied vocabulary and avoid very short answers.</p>
            <p>Do not worry if you make a small mistake; continue confidently.</p>
          </div>
        </div>

        {isSubmitted && (
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <h2 className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
              Speaking Response Submitted
            </h2>

            <p className="mt-3 text-sm leading-7 text-emerald-700/90 dark:text-emerald-300">
              Your response has been uploaded and saved successfully. You can now
              generate AI speaking feedback.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}