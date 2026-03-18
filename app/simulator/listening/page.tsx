import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/Footer";
import ListeningSimulator from "@/components/simulator/ListeningSimulator";
import { requirePremiumUser } from "@/lib/session";

export default async function ListeningPage() {
  await requirePremiumUser();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <AppNavbar />

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
              Listening Simulator
            </div>

            <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
              IELTS Listening Simulator
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-400">
              Practice with listening audio, timed questions, and instant
              scoring. In the next step, we can connect this module to database
              storage and listening history.
            </p>
          </div>

          <ListeningSimulator />
        </div>
      </section>

      <Footer />
    </main>
  );
}