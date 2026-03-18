"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type UserPlanActionsProps = {
  userId: string;
  currentPlan: string;
  currentStatus: string;
};

export default function UserPlanActions({
  userId,
  currentPlan,
  currentStatus,
}: UserPlanActionsProps) {
  const [loading, setLoading] = useState(false);

  const handleAction = async (action: "activate-premium" | "set-free") => {
    try {
      setLoading(true);

      const res = await fetch("/api/admin/users/update-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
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

  const isPremium = currentPlan === "PREMIUM" && currentStatus === "ACTIVE";

  return (
    <div className="flex flex-wrap gap-2">
      {!isPremium ? (
        <Button
          disabled={loading}
          onClick={() => handleAction("activate-premium")}
          className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
        >
          Activate Premium
        </Button>
      ) : (
        <Button
          disabled={loading}
          variant="outline"
          onClick={() => handleAction("set-free")}
          className="rounded-xl"
        >
          Set Free
        </Button>
      )}
    </div>
  );
}