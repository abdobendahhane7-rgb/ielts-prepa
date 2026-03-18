"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type PremiumRequestActionsProps = {
  requestId: string;
  userId: string;
  status: string;
};

export default function PremiumRequestActions({
  requestId,
  userId,
  status,
}: PremiumRequestActionsProps) {
  const [loading, setLoading] = useState(false);

  const handleAction = async (action: "approve" | "reject") => {
    try {
      setLoading(true);

      const res = await fetch("/api/admin/premium-requests/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          requestId,
          userId,
          action,
        }),
      });

      if (!res.ok) {
        alert("Action failed.");
        return;
      }

      window.location.reload();
    } catch (error) {
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (status !== "PENDING") {
    return (
      <div className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium dark:bg-slate-800">
        {status}
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <Button
        disabled={loading}
        onClick={() => handleAction("approve")}
        className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
      >
        Approve
      </Button>

      <Button
        disabled={loading}
        variant="outline"
        onClick={() => handleAction("reject")}
        className="rounded-xl"
      >
        Reject
      </Button>
    </div>
  );
}