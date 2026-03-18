import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/Footer";
import UpgradeRequestForm from "@/components/subscription/UpgradeRequestForm";
import { requireUser } from "@/lib/session";

export default async function UpgradePage() {
  await requireUser();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <AppNavbar />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold sm:text-4xl">
              Upgrade to Premium
            </h1>

            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Complete your payment and submit your payment reference to request
              premium activation.
            </p>
          </div>

          <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold">Payment Instructions</h2>

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Send your payment using one of the following methods and submit the
              payment reference below.
            </p>

            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>• Bank Transfer</li>
              <li>• Cash Deposit</li>
              <li>• Mobile Payment</li>
            </ul>

            <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              <p>
                Amount: <strong>99 MAD</strong>
              </p>
              <p>
                Reference: <strong>Use your account email</strong>
              </p>
              <p>
                After payment, submit your payment reference below for manual review.
              </p>
            </div>
          </div>

          <UpgradeRequestForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}