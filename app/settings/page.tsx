import Link from "next/link";
import {
  Mail,
  Shield,
  CreditCard,
  Smartphone,
  LifeBuoy,
  Crown,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/Footer";
import { requireStudentUser } from "@/lib/session";
import ProfileForm from "@/components/settings/ProfileForm";
import PasswordForm from "@/components/settings/PasswordForm";
import LogoutButton from "@/components/LogoutButton";

export default async function SettingsPage() {
  const user = await requireStudentUser();

  const currentPlan = user.subscription?.plan ?? "FREE";
  const subscriptionStatus = user.subscription?.status ?? "INACTIVE";

  const hasPremiumAccess =
    currentPlan === "PREMIUM" && subscriptionStatus === "ACTIVE";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <AppNavbar />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
              Account
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Account Settings
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-400">
              Manage your profile, subscription details, and account access settings.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <ProfileForm fullName={user.fullName} email={user.email} />
              <PasswordForm />
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Current Plan</h2>
                </div>

                <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Plan:
                    </span>{" "}
                    {currentPlan}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Status:
                    </span>{" "}
                    {subscriptionStatus}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Access:
                    </span>{" "}
                    {hasPremiumAccess ? "Premium Enabled" : "Premium Locked"}
                  </p>
                </div>

                <div className="mt-6">
                  <Link href="/pricing">
                    <Button className="w-full rounded-xl bg-blue-500 text-white hover:bg-blue-600">
                      {hasPremiumAccess ? "Manage Plan" : "Upgrade Plan"}
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white shadow-sm dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
                    <Crown className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">
                    {hasPremiumAccess ? "Premium Membership" : "Free Membership"}
                  </h2>
                </div>

                <p className="mt-4 text-sm leading-7 text-blue-100">
                  {hasPremiumAccess
                    ? "Your premium subscription is active. You currently have access to protected simulator modules."
                    : "You are currently on the free plan. Upgrade to unlock premium simulator modules and advanced features."}
                </p>

                <div className="mt-6">
                  <Link href="/pricing">
                    <Button className="w-full rounded-xl bg-white text-blue-600 hover:bg-slate-100">
                      {hasPremiumAccess ? "View Subscription" : "Upgrade Now"}
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-amber-100 p-3 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Device Access</h2>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Premium subscriptions may later be linked to one authorized device.
                  If you need device changes in the future, support assistance may be required.
                </p>

                <div className="mt-6">
                  <Link href="/support">
                    <Button variant="outline" className="w-full rounded-xl">
                      Contact Support
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Security</h2>
                </div>

                <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {user.email}
                  </p>
                  <p className="flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4" />
                    Account status: Active
                  </p>
                  <p>
                    Subscription verification:{" "}
                    <span className="font-medium text-slate-900 dark:text-white">
                      {subscriptionStatus}
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-red-100 p-3 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                    <LifeBuoy className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Help & Session</h2>
                </div>

                <div className="mt-6 space-y-3">
                  <Link href="/support">
                    <Button variant="outline" className="w-full rounded-xl">
                      Contact Support
                    </Button>
                  </Link>

                  <LogoutButton className="w-full rounded-xl border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}