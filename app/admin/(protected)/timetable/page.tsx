"use client";

import { useEffect, useState } from "react";
import type { TimetableRow } from "@/lib/types";
import { inputClass, buttonPrimaryClass, buttonDangerClass, buttonSecondaryClass } from "@/components/admin/formStyles";

export default function AdminTimetablePage() {
  const [rows, setRows] = useState<TimetableRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/timetable");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load the timetable.");
      setRows((data as TimetableRow[]).sort((a, b) => a.order - b.order));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load the timetable.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateRow(row: TimetableRow, patch: Partial<TimetableRow>) {
    setRows((prev) => prev?.map((r) => (r.id === row.id ? { ...r, ...patch } : r)) ?? prev);
    setError(null);
    try {
      const res = await fetch(`/api/admin/timetable/${row.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save changes.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save changes.");
    }
  }

  async function addRow() {
    setError(null);
    try {
      const res = await fetch("/api/admin/timetable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ time: "", activity: "New activity", note: "" }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to add row.");
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add row.");
    }
  }

  async function removeRow(row: TimetableRow) {
    if (!confirm("Delete this row?")) return;
    setError(null);
    try {
      const res = await fetch(`/api/admin/timetable/${row.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete row.");
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete row.");
    }
  }

  async function move(row: TimetableRow, direction: -1 | 1) {
    if (!rows) return;
    const index = rows.findIndex((r) => r.id === row.id);
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= rows.length) return;
    const other = rows[swapIndex];
    await Promise.all([
      updateRow(row, { order: other.order }),
      updateRow(other, { order: row.order }),
    ]);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-ink">Daily Practice Timetable</h1>
        <button type="button" onClick={addRow} className={buttonPrimaryClass}>
          Add Row
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">Edits save automatically as you leave each field.</p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {!rows ? (
        <p className="mt-6 text-muted">Loading…</p>
      ) : (
        <div className="mt-6 space-y-2">
          {rows.map((row, i) => (
            <div key={row.id} className="grid grid-cols-[1fr_2fr_2fr_auto] items-center gap-2 rounded-card border border-border bg-white/40 p-3">
              <input className={inputClass} placeholder="5:30 AM" defaultValue={row.time} onBlur={(e) => updateRow(row, { time: e.target.value })} />
              <input className={inputClass} placeholder="Activity" defaultValue={row.activity} onBlur={(e) => updateRow(row, { activity: e.target.value })} />
              <input className={inputClass} placeholder="Note (optional)" defaultValue={row.note ?? ""} onBlur={(e) => updateRow(row, { note: e.target.value })} />
              <div className="flex gap-1">
                <button type="button" disabled={i === 0} onClick={() => move(row, -1)} className={buttonSecondaryClass} aria-label="Move up">
                  ↑
                </button>
                <button type="button" disabled={i === rows.length - 1} onClick={() => move(row, 1)} className={buttonSecondaryClass} aria-label="Move down">
                  ↓
                </button>
                <button type="button" onClick={() => removeRow(row)} className={buttonDangerClass}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
