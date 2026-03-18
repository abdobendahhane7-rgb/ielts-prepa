import Link from "next/link";
import {
  Users,
  Crown,
  Clock3,
  ShieldCheck,
  ArrowRight,
  UserRound,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import AdminTopbar from "@/components/admin/AdminTopbar";
import { Button } from "@/components/ui/button";

export default async function AdminDashboardPage() {
  const totalUsers = await prisma.user.count();

  const freeUsers = await prisma.subscription.count({
    where: {
      plan: "FREE",
    },
  });

  const premiumUsers = await prisma.subscription.count({
    where: {
      plan: "PREMIUM",
      status: "ACTIVE",
    },
  });

  const pendingRequests = await prisma.premiumRequest.count({
    where: {
      status: "PENDING",
    },
  });

  const latestUsers = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
    include: {
      subscription: true,
    },
  });

  const latestRequests = await prisma.premiumRequest.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
    include: {
      user: true,
    },
  });

  const stats = [
    {
      title: "Total Students",
      value: totalUsers,
      icon: Users,
    },
    {
      title: "Free Users",
      value: freeUsers,
      icon: UserRound,
    },
    {
      title: "Premium Users",
      value: premiumUsers,
      icon: Crown,
    },
    {
      title: "Pending Requests",
      value: pendingRequests,
      icon: Clock3,
    },
  ];

  return (
    <>
      <AdminTopbar
        title="Admin Dashboard"
        description="Monitor students, subscriptions, and premium activation requests."
        currentPath="/admin/dashboard"
      />

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {stat.title}
                    </p>

                    <div className="rounded-xl bg-blue-100 p-2 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                </div>
              );
            })}
          </section>

          <section className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Latest Students</h2>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Recently created student accounts.
                  </p>
                </div>

                <ShieldCheck className="h-6 w-6 text-blue-500" />
              </div>

              <div className="mt-6 space-y-4">
                {latestUsers.length === 0 ? (
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    No users found.
                  </p>
                ) : (
                  latestUsers.map((user) => (
                    <div
                      key={user.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-semibold">{user.fullName}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {user.email}
                          </p>
                        </div>

                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          <span className="font-medium text-slate-900 dark:text-white">
                            {user.subscription?.plan ?? "FREE"}
                          </span>{" "}
                          / {user.subscription?.status ?? "INACTIVE"}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-6">
                <Link href="/admin/users">
                  <Button variant="outline" className="rounded-xl">
                    Manage Users
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Latest Premium Requests</h2>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Recently submitted premium upgrade requests.
                  </p>
                </div>

                <Crown className="h-6 w-6 text-blue-500" />
              </div>

              <div className="mt-6 space-y-4">
                {latestRequests.length === 0 ? (
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    No premium requests found.
                  </p>
                ) : (
                  latestRequests.map((request) => (
                    <div
                      key={request.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-semibold">{request.user.fullName}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {request.user.email}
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
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                        {request.paymentMethod} — {request.paymentReference}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-6">
                <Link href="/admin/premium-requests">
                  <Button variant="outline" className="rounded-xl">
                    Open Requests
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}