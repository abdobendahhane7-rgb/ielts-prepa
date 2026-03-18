"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ProfileFormProps = {
  fullName: string;
  email: string;
};

export default function ProfileForm({
  fullName: initialFullName,
  email: initialEmail,
}: ProfileFormProps) {
  const [fullName, setFullName] = useState(initialFullName);
  const [email, setEmail] = useState(initialEmail);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    if (!fullName || !email) {
      setError("Full name and email are required.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/account/update-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setSuccess("Profile updated successfully.");

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          <User className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Profile Information</h2>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            Update your account information.
          </p>
        </div>
      </div>

      <form
        className="mt-8"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Full Name</label>
            <Input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-12 rounded-xl"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-xl"
            />
          </div>
        </div>

        {error && (
          <p className="mt-4 text-sm font-medium text-red-500">{error}</p>
        )}

        {success && (
          <p className="mt-4 text-sm font-medium text-emerald-500">{success}</p>
        )}

        <div className="mt-6">
          <Button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-blue-500 text-white hover:bg-blue-600"
          >
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}