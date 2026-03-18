import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Mail,
  Crown,
  ShieldCheck,
  CalendarDays,
  ArrowLeft,
  FileText,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import AdminTopbar from "@/components/admin/AdminTopbar";
import UserPlanActions from "@/components/admin/UserPlanActions";

type AdminUserDetailsPageProps = {
  params: Promise<{
    userId: string;
  }>;
};

export default async function AdminUserDetailsPage({
  params,
}: AdminUserDetailsPageProps) {
  const { userId } = await params;

  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    include: {
      subscription: true,
      premiumRequests: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!user) {
    notFound();
  }

  const currentPlan = user.subscription?.plan ?? "FREE";
  const currentStatus = user.subscription?.status ?? "INACTIVE";

  return (
    <>
      <AdminTopbar
        title="User Details"
        description="Review user profile, subscription, and premium requests."
        currentPath="/admin/users"
      />

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <Link
              href="/admin/users"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-500 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Users
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left column */}
            <div className="space-y-8 lg:col-span-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-2xl font-bold">Profile Information</h2>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Full Name
                    </p>
                    <p className="mt-2 font-semibold">{user.fullName}</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="mt-2 flex items-center gap-2 font-semibold">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Account Created
                    </p>
                    <p className="mt-2 flex items-center gap-2 font-semibold">
                      <CalendarDays className="h-4 w-4" />
                      {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Premium Requests
                    </p>
                    <p className="mt-2 flex items-center gap-2 font-semibold">
                      <FileText className="h-4 w-4" />
                      {user.premiumRequests.length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-2xl font-bold">Premium Requests History</h2>

                <div className="mt-6 space-y-4">
                  {user.premiumRequests.length === 0 ? (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                      No premium requests found for this user.
                    </div>
                  ) : (
                    user.premiumRequests.map((request) => (
                      <div
                        key={request.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="font-semibold">
                              {request.paymentMethod}
                            </p>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                              Reference: {request.paymentReference}
                            </p>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                              Note: {request.note || "No note"}
                            </p>
                          </div>

                          <div className="text-sm">
                            <span
                              className={`rounded-full px-3 py-1 font-medium ${
                                request.status === "PENDING"
                                  ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                                  : request.status === "APPROVED"
                                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                                  : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                              }`}
                            >
                              {request.status}
                            </span>

                            <p className="mt-2 text-slate-600 dark:text-slate-400">
                              {new Date(request.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Crown className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Subscription</h2>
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
                    {currentStatus}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Access:
                    </span>{" "}
                    {currentPlan === "PREMIUM" && currentStatus === "ACTIVE"
                      ? "Premium Enabled"
                      : "Premium Locked"}
                  </p>
                </div>

                <div className="mt-6">
                  <UserPlanActions
                    userId={user.id}
                    currentPlan={currentPlan}
                    currentStatus={currentStatus}
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold">Admin Notes</h2>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Use this page to review this student account, track payment
                  request history, and activate or remove premium access when needed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}