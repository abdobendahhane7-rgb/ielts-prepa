import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  BadgeHelp,
  CreditCard,
  LifeBuoy,
  LockKeyhole,
  Mail,
  MessageSquare,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const helpTopics = [
  {
    title: "Subscription Help",
    description: "Questions about plans, upgrades, renewals, or payment issues.",
    icon: CreditCard,
  },
  {
    title: "Device Reset Request",
    description: "Ask support to manually reset the authorized device on your subscription.",
    icon: LockKeyhole,
  },
  {
    title: "Account Access",
    description: "Problems related to login, password, or account recovery.",
    icon: ShieldAlert,
  },
  {
    title: "General Support",
    description: "Need help using IELTS Prepa or understanding a feature?",
    icon: LifeBuoy,
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
              <BadgeHelp className="h-4 w-4" />
              Support Center
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              How can we help you?
            </h1>

            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
              Contact IELTS Prepa support for subscription questions, account issues,
              or manual device reset requests.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {helpTopics.map((topic) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.title}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="inline-flex rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h2 className="mt-5 text-xl font-semibold">{topic.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {topic.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <MessageSquare className="h-6 w-6" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">Contact Support</h2>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                      Send a request and our team will review it.
                    </p>
                  </div>
                </div>

                <form className="mt-8 space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium">Full Name</label>
                      <Input
                        type="text"
                        placeholder="Your full name"
                        className="h-12 rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">Email</label>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        className="h-12 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">Subject</label>
                    <Input
                      type="text"
                      placeholder="Ex: Device reset request"
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">Message</label>
                    <textarea
                      placeholder="Describe your issue..."
                      className="min-h-[160px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:placeholder:text-slate-500"
                    />
                  </div>

                  <Button className="h-12 rounded-xl bg-blue-500 px-8 text-white hover:bg-blue-600">
                    Send Request
                  </Button>
                </form>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Direct Contact</h2>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  For urgent subscription or account issues, you can contact support directly by email.
                </p>

                <p className="mt-4 font-medium text-blue-500">
                  support@ieltsprepa.com
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-xl font-bold">Device Reset Policy</h2>

                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Each active subscription is linked to one device. If you change
                  device, you can request a manual reset through support.
                </p>

                <div className="mt-6">
                  <Link href="/pricing">
                    <Button variant="outline" className="w-full rounded-xl">
                      View Plans
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-xl font-bold">Before You Contact Us</h2>

                <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  <li>• Check your subscription status</li>
                  <li>• Verify your login email</li>
                  <li>• Mention the issue clearly</li>
                  <li>• Include your account details if needed</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}