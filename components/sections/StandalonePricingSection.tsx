import Link from "next/link";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Bronze",
    priceMain: "14",
    priceDecimal: "99",
    ribbon: "IELTS START",
    ribbonColor: "bg-orange-400",
    access: "Access: 5 Days",
    simulatorEssays: 3,
    writingCorrectionsTask1: 2,
    writingCorrectionsTask2: 3,
  },
  {
    name: "Silver",
    priceMain: "29",
    priceDecimal: "99",
    ribbon: "IELTS PRO",
    ribbonColor: "bg-slate-300",
    access: "Access: 1 Month",
    simulatorEssays: 8,
    writingCorrectionsTask1: 2,
    writingCorrectionsTask2: 3,
  },
  {
    name: "Gold",
    priceMain: "49",
    priceDecimal: "99",
    ribbon: "IELTS MAX",
    ribbonColor: "bg-yellow-400",
    access: "Access: 2 Months",
    simulatorEssays: 15,
    writingCorrectionsTask1: 2,
    writingCorrectionsTask2: 3,
  },
];

export default function StandalonePricingSection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
            Pricing Plans
          </p>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white">
            Choose your IELTS Prepa subscription
          </h1>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-400">
            Unlock simulator access, AI writing correction, and structured IELTS
            training with the plan that matches your goals.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="relative mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-blue-500 bg-white shadow-md dark:border-blue-500 dark:bg-slate-900"
            >
              <div className="relative bg-blue-600 px-5 py-7 text-center">
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>

                <div
                  className={`absolute right-[-46px] top-[16px] w-[150px] rotate-45 py-1 text-center text-[10px] font-semibold uppercase text-white ${plan.ribbonColor}`}
                >
                  {plan.ribbon}
                </div>
              </div>

              <div className="bg-slate-50 px-6 py-8 dark:bg-slate-950">
                <div className="text-center">
                  <div className="inline-flex items-start text-slate-700 dark:text-slate-200">
                    <span className="mt-1 text-2xl font-semibold">$</span>
                    <span className="text-6xl font-bold leading-none">{plan.priceMain}</span>
                    <span className="mt-1 text-2xl font-semibold">{plan.priceDecimal}</span>
                  </div>
                </div>

                <div className="mt-8 space-y-0 text-center text-sm">
                  <div className="border-b border-slate-300 py-4 dark:border-slate-700">
                    <p className="text-slate-600 dark:text-slate-300">
                      Listening practice:{" "}
                      <span className="font-bold text-blue-500">40</span> IELTS-style tests
                    </p>
                  </div>

                  <div className="border-b border-slate-300 py-4 dark:border-slate-700">
                    <p className="text-slate-600 dark:text-slate-300">
                      Reading practice:{" "}
                      <span className="font-bold text-blue-500">40</span> IELTS-style tests
                    </p>
                  </div>

                  <div className="border-b border-slate-300 py-4 dark:border-slate-700">
                    <p className="text-slate-600 dark:text-slate-300">
                      Writing simulator access:{" "}
                      <span className="font-bold text-blue-500">{plan.simulatorEssays}</span> essays included
                    </p>
                  </div>

                  <div className="border-b border-slate-300 py-4 dark:border-slate-700">
                    <p className="text-slate-600 dark:text-slate-300">
                      Writing Task 1 corrections:{" "}
                      <span className="font-bold text-blue-500">{plan.writingCorrectionsTask1}</span> included
                    </p>
                  </div>

                  <div className="border-b border-slate-300 py-4 dark:border-slate-700">
                    <p className="text-slate-600 dark:text-slate-300">
                      Writing Task 2 corrections:{" "}
                      <span className="font-bold text-blue-500">{plan.writingCorrectionsTask2}</span> included
                    </p>
                  </div>

                  <div className="border-b border-slate-300 py-4 dark:border-slate-700">
                    <p className="text-slate-600 dark:text-slate-300">
                      IELTS <span className="font-bold text-blue-500">2026</span> updated content
                    </p>
                  </div>
                </div>

                <div className="pt-5 text-center">
                  <p className="text-xl font-semibold text-slate-700 dark:text-slate-200">
                    {plan.access}
                  </p>
                </div>

                <div className="mt-6 flex justify-center">
                  <Link href="/register">
                    <Button className="rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-8 py-5 text-sm font-semibold text-white hover:from-sky-500 hover:to-blue-700">
                      SUBSCRIBE
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Need help choosing a plan? Start with Bronze and upgrade later anytime.
          </p>
        </div>
      </div>
    </section>
  );
}