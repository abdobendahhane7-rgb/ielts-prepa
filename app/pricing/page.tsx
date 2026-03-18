import Link from "next/link";
import { Check, Crown, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCurrentUser } from "@/lib/session";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    price: "0 MAD",
    period: "/month",
    description: "Start exploring IELTS Prepa with limited access.",
    planKey: "FREE",
    features: [
      "Access to dashboard",
      "View pricing and platform pages",
      "Limited simulator preview",
      "Basic account access",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "99 MAD",
    period: "/month",
    description: "Unlock the full IELTS preparation experience.",
    planKey: "PREMIUM",
    features: [
      "Full simulator access",
      "Listening, Reading, Writing, Speaking",
      "Premium protected modules",
      "Future AI correction features",
    ],
    popular: true,
  },
];

export default async function PricingPage() {
  const user = await getCurrentUser();

  const currentPlan = user?.subscription?.plan ?? "FREE";
  const subscriptionStatus = user?.subscription?.status ?? "INACTIVE";

  const hasPremiumAccess =
    currentPlan === "PREMIUM" && subscriptionStatus === "ACTIVE";

  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
              <Sparkles className="h-4 w-4" />
              Pricing Plans
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Choose the right plan for your IELTS preparation
            </h1>

            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
              Start free or upgrade to premium to unlock the full IELTS simulator
              and future AI-powered correction features.
            </p>

            {user && (
              <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm dark:border-slate-800 dark:bg-slate-900">
                <span>
                  <span className="font-semibold">Current Plan:</span> {currentPlan}
                </span>
                <span>
                  <span className="font-semibold">Status:</span> {subscriptionStatus}
                </span>
              </div>
            )}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {plans.map((plan) => {
              const isCurrentPlan =
                user &&
                currentPlan === plan.planKey &&
                (
                  plan.planKey === "FREE"
                    ? true
                    : subscriptionStatus === "ACTIVE"
                );

              return (
                <div
                  key={plan.name}
                  className={`relative rounded-3xl border p-8 shadow-sm transition ${
                    plan.popular
                      ? "border-blue-500 bg-white dark:bg-slate-900"
                      : "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute right-6 top-6 inline-flex items-center gap-2 rounded-full bg-blue-500 px-3 py-1 text-xs font-semibold text-white">
                      <Crown className="h-3.5 w-3.5" />
                      Most Popular
                    </div>
                  )}

                  <div className="max-w-xl">
                    <h2 className="text-2xl font-bold">{plan.name}</h2>
                    <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-end gap-2">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="pb-1 text-sm text-slate-500 dark:text-slate-400">
                        {plan.period}
                      </span>
                    </div>

                    <div className="mt-8 space-y-4">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-3">
                          <Check className="mt-0.5 h-5 w-5 text-emerald-500" />
                          <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8">
                      {!user ? (
                        <Link href="/register">
                          <Button
                            className={`w-full rounded-xl ${
                              plan.popular
                                ? "bg-blue-500 text-white hover:bg-blue-600"
                                : ""
                            }`}
                            variant={plan.popular ? "default" : "outline"}
                          >
                            Get Started
                          </Button>
                        </Link>
                      ) : isCurrentPlan ? (
                        <Button
                          disabled
                          className="w-full rounded-xl bg-slate-300 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          Current Plan
                        </Button>
                      ) : plan.planKey === "PREMIUM" ? (
                        <Link href="/upgrade">
                          <Button className="w-full rounded-xl bg-blue-500 text-white hover:bg-blue-600">
                            Upgrade to Premium
                          </Button>
                        </Link>
                      ) : (
                        <Button variant="outline" className="w-full rounded-xl">
                          Free Plan Active
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-2xl font-bold">Need more advanced billing later?</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-400">
              Stripe integration, real payments, renewals, and plan upgrades can be
              connected next. For now, this pricing page is linked to your real
              account subscription state.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}