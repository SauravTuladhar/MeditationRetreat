"use client";

import { useState, type FormEvent } from "react";
import { inputClass, labelClass, buttonPrimaryClass } from "@/components/admin/formStyles";

export default function AdminAccountPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to change password.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setSaved(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-sm">
      <h1 className="text-2xl font-semibold text-ink">My Account</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-card border border-border bg-white/40 p-6">
        <h2 className="text-lg font-semibold text-ink">Change Password</h2>
        <div>
          <label htmlFor="currentPassword" className={labelClass}>
            Current password
          </label>
          <input
            id="currentPassword"
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="newPassword" className={labelClass}>
            New password
          </label>
          <input
            id="newPassword"
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={inputClass}
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        {saved && <p className="text-sm text-green-700">Password updated.</p>}
        <button type="submit" disabled={submitting} className={buttonPrimaryClass}>
          {submitting ? "Saving…" : "Change Password"}
        </button>
      </form>
    </div>
  );
}
