"use client";

import { useEffect, useState } from "react";
import type { LocaleStrings } from "@/lib/types";
import { inputClass, buttonPrimaryClass } from "@/components/admin/formStyles";

export default function AdminLocalesPage() {
  const [strings, setStrings] = useState<LocaleStrings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/locales")
      .then((res) => res.json())
      .then(setStrings);
  }, []);

  async function handleSave() {
    if (!strings) return;
    setSaving(true);
    await fetch("/api/admin/locales", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(strings) });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (!strings) return <p className="text-muted">Loading…</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-ink">Site Text / Labels</h1>
      <p className="mt-2 text-sm text-muted">
        Edit the wording used in navigation and other UI labels across the public site. To add another language, a developer can add a new
        locale file (see docs/CLIENT_SETUP_AND_DEBUGGING.md) reusing this same key structure.
      </p>

      <div className="mt-6 space-y-3">
        {Object.entries(strings).map(([key, value]) => (
          <div key={key} className="grid grid-cols-[1fr_2fr] items-center gap-3">
            <label className="text-xs text-muted" htmlFor={`label-${key}`}>
              {key}
            </label>
            <input
              id={`label-${key}`}
              className={inputClass}
              value={value}
              onChange={(e) => setStrings({ ...strings, [key]: e.target.value })}
            />
          </div>
        ))}
      </div>

      <button type="button" disabled={saving} onClick={handleSave} className={`${buttonPrimaryClass} mt-6`}>
        {saving ? "Saving…" : "Save"}
      </button>
      {saved && <p className="mt-2 text-sm text-primary">Saved.</p>}
    </div>
  );
}
