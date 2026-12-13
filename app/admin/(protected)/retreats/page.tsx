"use client";

import { useEffect, useState } from "react";
import type { Retreat } from "@/lib/types";
import { buttonPrimaryClass, buttonDangerClass, buttonSecondaryClass } from "@/components/admin/formStyles";

export default function AdminRetreatsPage() {
  const [retreats, setRetreats] = useState<Retreat[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/retreats");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load retreats.");
      setRetreats((data as Retreat[]).sort((a, b) => a.order - b.order));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load retreats.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(retreat: Retreat, patch: Partial<Retreat>) {
    setError(null);
    try {
      const res = await fetch(`/api/admin/retreats/${retreat.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save changes.");
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save changes.");
    }
  }

  async function move(retreat: Retreat, direction: -1 | 1) {
    if (!retreats) return;
    setError(null);
    const sorted = [...retreats].sort((a, b) => a.order - b.order);
    const index = sorted.findIndex((r) => r.id === retreat.id);
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= sorted.length) return;
    const other = sorted[swapIndex];
    try {
      const results = await Promise.all([
        fetch(`/api/admin/retreats/${retreat.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ order: other.order }) }),
        fetch(`/api/admin/retreats/${other.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ order: retreat.order }) }),
      ]);
      for (const res of results) {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Failed to reorder retreats.");
        }
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reorder retreats.");
    }
  }

  async function remove(retreat: Retreat) {
    if (!confirm(`Delete "${retreat.title}"?`)) return;
    setError(null);
    try {
      const res = await fetch(`/api/admin/retreats/${retreat.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete retreat.");
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete retreat.");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-ink">Retreats &amp; Sessions</h1>
        <a href="/admin/retreats/new" className={buttonPrimaryClass}>
          New Retreat
        </a>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {!retreats ? (
        <p className="mt-6 text-muted">Loading…</p>
      ) : (
        <ul className="mt-6 divide-y divide-border rounded-card border border-border bg-white/40">
          {retreats.map((retreat, i) => (
            <li key={retreat.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium text-ink">
                  {retreat.title} {retreat.archived && <span className="text-xs text-muted">(archived)</span>}
                </p>
                <p className="text-xs text-muted">
                  {retreat.format} · {retreat.startDate} · {retreat.teacher}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={i === 0} onClick={() => move(retreat, -1)} className={buttonSecondaryClass} aria-label="Move up">
                  ↑
                </button>
                <button
                  type="button"
                  disabled={i === retreats.length - 1}
                  onClick={() => move(retreat, 1)}
                  className={buttonSecondaryClass}
                  aria-label="Move down"
                >
                  ↓
                </button>
                <a href={`/admin/retreats/${retreat.id}`} className={buttonSecondaryClass}>
                  Edit
                </a>
                <button type="button" onClick={() => save(retreat, { archived: !retreat.archived })} className={buttonSecondaryClass}>
                  {retreat.archived ? "Unarchive" : "Archive"}
                </button>
                <button type="button" onClick={() => remove(retreat)} className={buttonDangerClass}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
