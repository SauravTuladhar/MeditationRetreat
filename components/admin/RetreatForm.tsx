"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Retreat, RetreatFormat } from "@/lib/types";
import { inputClass, labelClass, buttonPrimaryClass } from "./formStyles";

type Draft = Omit<Retreat, "id">;

const BLANK: Draft = {
  title: "",
  startDate: new Date().toISOString().slice(0, 10),
  endDate: "",
  teacher: "",
  format: "In-Person",
  capacityNotes: "",
  registrationLink: "",
  archived: false,
  order: 0,
};

const FORMATS: RetreatFormat[] = ["Silent", "Guided", "Online", "In-Person"];

export default function RetreatForm({ retreatId, initial }: { retreatId?: string; initial?: Draft }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(initial ?? BLANK);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(retreatId ? `/api/admin/retreats/${retreatId}` : "/api/admin/retreats", {
        method: retreatId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Save failed.");
      }
      router.push("/admin/retreats");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-xl space-y-5">
      <div>
        <label className={labelClass}>Title</label>
        <input className={inputClass} value={draft.title} onChange={(e) => update("title", e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Start date</label>
          <input type="date" className={inputClass} value={draft.startDate.slice(0, 10)} onChange={(e) => update("startDate", e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>End date (optional)</label>
          <input type="date" className={inputClass} value={draft.endDate?.slice(0, 10) ?? ""} onChange={(e) => update("endDate", e.target.value)} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Guiding teacher</label>
        <input className={inputClass} value={draft.teacher} onChange={(e) => update("teacher", e.target.value)} />
      </div>
      <div>
        <label className={labelClass}>Format</label>
        <select className={inputClass} value={draft.format} onChange={(e) => update("format", e.target.value as RetreatFormat)}>
          {FORMATS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClass}>Capacity / notes</label>
        <input className={inputClass} value={draft.capacityNotes ?? ""} onChange={(e) => update("capacityNotes", e.target.value)} />
      </div>
      <div>
        <label className={labelClass}>Registration / inquiry link</label>
        <input className={inputClass} value={draft.registrationLink ?? ""} onChange={(e) => update("registrationLink", e.target.value)} />
      </div>
      <label className="flex items-center gap-2 text-sm text-ink">
        <input type="checkbox" checked={draft.archived} onChange={(e) => update("archived", e.target.checked)} />
        Archived (hidden from the public upcoming list)
      </label>

      {error && <p className="text-sm text-red-700">{error}</p>}
      <button type="button" disabled={saving} onClick={handleSave} className={buttonPrimaryClass}>
        {saving ? "Saving…" : "Save"}
      </button>
    </div>
  );
}
