"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReceiptUpload from "@/components/subscription/ReceiptUpload";

export default function UpgradeRequestForm() {
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentReference, setPaymentReference] = useState("");
  const [receiptUrl, setReceiptUrl] = useState("");
  const [note, setNote] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    if (!paymentMethod || !paymentReference) {
      setError("Payment method and payment reference are required.");
      return;
    }

    if (!receiptUrl) {
      setError("Please upload the receipt image first.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/subscription/request-upgrade", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentMethod,
          paymentReference,
          receiptUrl,
          note,
        }),
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setSuccess("Your premium request has been submitted successfully.");
      setPaymentMethod("");
      setPaymentReference("");
      setReceiptUrl("");
      setNote("");
    } catch (error) {
      console.error("UPGRADE REQUEST ERROR:", error);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-xl font-semibold">Submit Payment Reference</h2>

      <div className="mt-6 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium">Payment Method</label>
          <Input
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            placeholder="Bank transfer / Cash deposit / Mobile payment"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Payment Reference</label>
          <Input
            value={paymentReference}
            onChange={(e) => setPaymentReference(e.target.value)}
            placeholder="Transaction reference"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Receipt Image
          </label>
          <ReceiptUpload value={receiptUrl} onChange={setReceiptUrl} />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Note (optional)</label>
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Additional information"
          />
        </div>

        {error && (
          <p className="text-sm font-medium text-red-500">{error}</p>
        )}

        {success && (
          <p className="text-sm font-medium text-emerald-500">{success}</p>
        )}

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full rounded-xl bg-blue-500 text-white hover:bg-blue-600"
        >
          {loading ? "Submitting..." : "Submit Upgrade Request"}
        </Button>
      </div>
    </div>
  );
}