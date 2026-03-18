import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-16 text-center text-white shadow-xl">

          {/* background blur */}
          <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-white/20 blur-3xl"></div>

          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
            Start preparing for IELTS today
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
            Practice with our AI-powered simulator, improve your writing and speaking,
            and track your progress toward your target band score.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button className="rounded-full bg-white px-8 py-6 text-base font-semibold text-blue-600 hover:bg-slate-100">
                Create Your Account
              </Button>
            </Link>

            <Link href="/pricing">
              <Button
                variant="outline"
                className="rounded-full border-white px-8 py-6 text-base font-semibold text-white hover:bg-white hover:text-blue-600"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}