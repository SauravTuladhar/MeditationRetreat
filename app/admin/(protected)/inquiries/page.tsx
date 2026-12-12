"use client";

import { useEffect, useState } from "react";
import type { Inquiry } from "@/lib/types";
import { buttonSecondaryClass, buttonDangerClass } from "@/components/admin/formStyles";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);

  async function load() {
    const res = await fetch("/api/admin/inquiries");
    const data: Inquiry[] = await res.json();
    setInquiries(data.sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime()));
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleRead(inquiry: Inquiry) {
    await fetch(`/api/admin/inquiries/${inquiry.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !inquiry.read }),
    });
    load();
  }

  async function remove(inquiry: Inquiry) {
    if (!confirm(`Delete this message from ${inquiry.name}?`)) return;
    await fetch(`/api/admin/inquiries/${inquiry.id}`, { method: "DELETE" });
    load();
  }

  const unreadCount = inquiries?.filter((i) => !i.read).length ?? 0;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">
        Contact Inquiries {unreadCount > 0 && <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-sm text-on-primary">{unreadCount} new</span>}
      </h1>
      <p className="mt-2 text-sm text-muted">Messages submitted through the public Contact page's inquiry form.</p>

      {!inquiries ? (
        <p className="mt-6 text-muted">Loading…</p>
      ) : inquiries.length === 0 ? (
        <p className="mt-6 text-muted">No inquiries yet.</p>
      ) : (
        <ul className="mt-6 divide-y divide-border rounded-card border border-border bg-white/40">
          {inquiries.map((inquiry) => (
            <li key={inquiry.id} className={`p-4 ${inquiry.read ? "" : "bg-primary/5"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-ink">
                    {inquiry.name} {!inquiry.read && <span className="text-xs text-primary">(new)</span>}
                  </p>
                  <p className="text-xs text-muted">
                    <a href={`mailto:${inquiry.email}`} className="underline">
                      {inquiry.email}
                    </a>{" "}
                    · {new Date(inquiry.receivedAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => toggleRead(inquiry)} className={buttonSecondaryClass}>
                    {inquiry.read ? "Mark Unread" : "Mark Read"}
                  </button>
                  <button type="button" onClick={() => remove(inquiry)} className={buttonDangerClass}>
                    Delete
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-line text-ink">{inquiry.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
