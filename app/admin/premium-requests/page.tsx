import AdminTopbar from "@/components/admin/AdminTopbar";
import PremiumRequestActions from "@/components/admin/PremiumRequestActions";
import ReceiptViewer from "@/components/admin/ReceiptViewer";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

type AdminPremiumRequestsPageProps = {
  searchParams: Promise<{
    q?: string;
    status?: string;
  }>;
};

export default async function AdminPremiumRequestsPage({
  searchParams,
}: AdminPremiumRequestsPageProps) {
  const params = await searchParams;

  const q = params.q?.trim() || "";
  const status = params.status || "";

  const where: Prisma.PremiumRequestWhereInput = {
    AND: [
      q
        ? {
            OR: [
              {
                user: {
                  fullName: {
                    contains: q,
                  },
                },
              },
              {
                user: {
                  email: {
                    contains: q,
                  },
                },
              },
              {
                paymentReference: {
                  contains: q,
                },
              },
            ],
          }
        : {},
      status
        ? {
            status,
          }
        : {},
    ],
  };

  const requests = await prisma.premiumRequest.findMany({
    where,
    include: {
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <>
      <AdminTopbar
        title="Premium Requests"
        description="Search and review premium upgrade requests submitted by students."
        currentPath="/admin/premium-requests"
      />

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Filters */}
          <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <form className="grid gap-4 md:grid-cols-3">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  Search
                </label>

                <input
                  type="text"
                  name="q"
                  defaultValue={q}
                  placeholder="Search by full name, email, or payment reference"
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Status
                </label>

                <select
                  name="status"
                  defaultValue={status}
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="">All Statuses</option>
                  <option value="PENDING">PENDING</option>
                  <option value="APPROVED">APPROVED</option>
                  <option value="REJECTED">REJECTED</option>
                </select>
              </div>

              <div className="flex items-end gap-3 md:col-span-3">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
                >
                  Apply Filters
                </button>

                <a
                  href="/admin/premium-requests"
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  Reset
                </a>
              </div>
            </form>
          </div>

          {/* Results count */}
          <div className="mb-4 text-sm text-slate-600 dark:text-slate-400">
            {requests.length} request{requests.length !== 1 ? "s" : ""} found
          </div>

          {/* Requests */}
          <div className="space-y-6">
            {requests.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-slate-600 dark:text-slate-400">
                  No premium requests found.
                </p>
              </div>
            ) : (
              requests.map((request) => (
                <div
                  key={request.id}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="grid gap-6 lg:grid-cols-3">
                    {/* User */}
                    <div className="space-y-2">
                      <h2 className="text-xl font-bold">
                        {request.user.fullName}
                      </h2>

                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {request.user.email}
                      </p>

                      <p className="text-sm">
                        <span className="font-semibold">Status:</span>{" "}
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            request.status === "PENDING"
                              ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                              : request.status === "APPROVED"
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                              : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                          }`}
                        >
                          {request.status}
                        </span>
                      </p>
                    </div>

                    {/* Payment Info */}
                    <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <p>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          Payment Method:
                        </span>{" "}
                        {request.paymentMethod}
                      </p>

                      <p>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          Reference:
                        </span>{" "}
                        {request.paymentReference}
                      </p>

                      <p>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          Note:
                        </span>{" "}
                        {request.note || "No note"}
                      </p>

                      <p>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          Submitted:
                        </span>{" "}
                        {new Date(request.createdAt).toLocaleDateString()}
                      </p>

                      {/* Receipt */}
                      <div className="pt-2">
                        <p className="mb-2 font-semibold text-slate-900 dark:text-white">
                          Receipt:
                        </p>

                        {request.receiptUrl ? (
                          <ReceiptViewer receiptUrl={request.receiptUrl} />
                        ) : (
                          <p>No receipt uploaded.</p>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-start justify-end">
                      <PremiumRequestActions
                        requestId={request.id}
                        userId={request.userId}
                        status={request.status}
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}