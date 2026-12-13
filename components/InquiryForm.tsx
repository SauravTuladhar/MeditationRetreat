"use client";

import { useState, type FormEvent } from "react";

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("Something went wrong. Please try again.");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), message: data.get("message") }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded-card border border-border bg-white/40 p-6 text-ink">
        Thank you for reaching out. We will be in touch soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-card border border-border bg-white/40 p-6">
      <div>
        <label htmlFor="inquiry-name" className="block text-sm font-medium text-ink">
          Name
        </label>
        <input id="inquiry-name" name="name" required className="mt-1 w-full rounded-card border border-border bg-surface px-3 py-2" />
      </div>
      <div>
        <label htmlFor="inquiry-email" className="block text-sm font-medium text-ink">
          Email
        </label>
        <input id="inquiry-email" name="email" type="email" required className="mt-1 w-full rounded-card border border-border bg-surface px-3 py-2" />
      </div>
      <div>
        <label htmlFor="inquiry-message" className="block text-sm font-medium text-ink">
          Message
        </label>
        <textarea id="inquiry-message" name="message" required rows={4} className="mt-1 w-full rounded-card border border-border bg-surface px-3 py-2" />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="motion-safe-transition rounded-full bg-primary px-6 py-2 font-medium text-on-primary hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send Inquiry"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
