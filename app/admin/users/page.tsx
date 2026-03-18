import Link from "next/link";
import AdminTopbar from "@/components/admin/AdminTopbar";
import UserPlanActions from "@/components/admin/UserPlanActions";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

type AdminUsersPageProps = {
  searchParams: Promise<{
    q?: string;
    plan?: string;
    status?: string;
  }>;
};

export default async function AdminUsersPage({
  searchParams,
}: AdminUsersPageProps) {
  const params = await searchParams;

  const q = params.q?.trim() || "";
  const plan = params.plan || "";
  const status = params.status || "";

  const where: Prisma.UserWhereInput = {
    AND: [
      q
        ? {
            OR: [
              {
                fullName: {
                  contains: q,
                },
              },
              {
                email: {
                  contains: q,
                },
              },
            ],
          }
        : {},
      plan
        ? {
            subscription: {
              is: {
                plan,
              },
            },
          }
        : {},
      status
        ? {
            subscription: {
              is: {
                status,
              },
            },
          }
        : {},
    ],
  };

  const users = await prisma.user.findMany({
    where,
    include: {
      subscription: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <>
      <AdminTopbar
        title="Students Management"
        description="Search students, filter subscriptions, manage premium access, and reset device access."
        currentPath="/admin/users"
      />

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <form className="grid gap-4 md:grid-cols-4">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">Search</label>
                <input
                  type="text"
                  name="q"
                  defaultValue={q}
                  placeholder="Search by full name or email"
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Plan</label>
                <select
                  name="plan"
                  defaultValue={plan}
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="">All Plans</option>
                  <option value="FREE">FREE</option>
                  <option value="PREMIUM">PREMIUM</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Status</label>
                <select
                  name="status"
                  defaultValue={status}
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="">All Statuses</option>
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>

              <div className="flex items-end gap-3 md:col-span-4">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
                >
                  Apply Filters
                </button>

                <a
                  href="/admin/users"
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  Reset
                </a>
              </div>
            </form>
          </div>

          <div className="mb-4 text-sm text-slate-600 dark:text-slate-400">
            {users.length} result{users.length !== 1 ? "s" : ""} found
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold">Full Name</th>
                    <th className="px-6 py-4 text-sm font-semibold">Email</th>
                    <th className="px-6 py-4 text-sm font-semibold">Plan</th>
                    <th className="px-6 py-4 text-sm font-semibold">Status</th>
                    <th className="px-6 py-4 text-sm font-semibold">Device Lock</th>
                    <th className="px-6 py-4 text-sm font-semibold">Created At</th>
                    <th className="px-6 py-4 text-sm font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-8 text-center text-sm text-slate-600 dark:text-slate-400"
                      >
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => {
                      const userPlan = user.subscription?.plan ?? "FREE";
                      const userStatus = user.subscription?.status ?? "INACTIVE";
                      const hasDeviceLock = !!user.authorizedDeviceId;

                      return (
                        <tr
                          key={user.id}
                          className="border-b border-slate-200 last:border-0 dark:border-slate-800"
                        >
                          <td className="px-6 py-4 font-medium">
                            <Link
                              href={`/admin/users/${user.id}`}
                              className="text-blue-500 hover:underline"
                            >
                              {user.fullName}
                            </Link>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                            {user.email}
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                userPlan === "PREMIUM"
                                  ? "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                                  : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                              }`}
                            >
                              {userPlan}
                            </span>
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                userStatus === "ACTIVE"
                                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                                  : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                              }`}
                            >
                              {userStatus}
                            </span>
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                hasDeviceLock
                                  ? "bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400"
                                  : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                              }`}
                            >
                              {hasDeviceLock ? "Locked" : "Not Locked"}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-2">
                              <UserPlanActions
                                userId={user.id}
                                currentPlan={userPlan}
                                currentStatus={userStatus}
                              />

                              <form
                                action="/api/admin/reset-device"
                                method="POST"
                              >
                                <input
                                  type="hidden"
                                  name="userId"
                                  value={user.id}
                                />
                                <button
                                  type="submit"
                                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                                >
                                  Reset Device
                                </button>
                              </form>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}