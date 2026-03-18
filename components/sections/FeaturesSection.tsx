import {
  Mic,
  PenTool,
  Headphones,
  FileText,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    title: "AI Speaking Correction",
    description:
      "Analyze fluency, pronunciation, grammar, and lexical resource with smart AI feedback.",
    icon: Mic,
  },
  {
    title: "AI Writing Feedback",
    description:
      "Get detailed corrections for task response, coherence, grammar, and vocabulary.",
    icon: PenTool,
  },
  {
    title: "Listening Simulator",
    description:
      "Practice with realistic timing and exam-style listening sections.",
    icon: Headphones,
  },
  {
    title: "Reading Tests",
    description:
      "Train with passage-based questions and track your comprehension progress.",
    icon: FileText,
  },
  {
    title: "Band Score Prediction",
    description:
      "Estimate your IELTS score progression with simple analytics and performance tracking.",
    icon: BarChart3,
  },
  {
    title: "Secure Student Access",
    description:
      "Prepare for subscription-based access with secure and scalable account management.",
    icon: ShieldCheck,
  },
];

export default function FeaturesSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
            Features
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white">
            Everything you need to improve your IELTS score
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-400">
            IELTS Prepa combines realistic practice, AI feedback, and progress tracking
            in one modern platform.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="inline-flex rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}