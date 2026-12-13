"use client";

import { useEffect, useState } from "react";
import type { ThemeSettings } from "@/lib/types";
import { checkContrast } from "@/lib/theme/contrast";
import { labelClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/formStyles";

const FONT_PRESETS: ThemeSettings["fontPreset"][] = ["serif", "sans", "classic"];

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const contrast = checkContrast(value);
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="mt-1 flex items-center gap-3">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-10 w-14 rounded-card border border-border" />
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-28 rounded-card border border-border px-2 py-1 text-sm" />
        <span
          className={`rounded-full px-2 py-1 text-xs ${contrast.passesAA ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}
          title="Contrast of automatically-chosen text color against this background"
        >
          {contrast.passesAA ? "AA ✓" : "Low contrast, auto text color used"} ({contrast.ratio.toFixed(1)}:1)
        </span>
      </div>
    </div>
  );
}

export default function AdminThemePage() {
  const [theme, setTheme] = useState<ThemeSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/theme")
      .then((res) => res.json())
      .then(setTheme)
      .catch(() => setError("Failed to load theme settings."));
  }, []);

  async function handleSave() {
    if (!theme) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/theme", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(theme) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to save theme.");
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save theme.");
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    if (!confirm("Reset to the default theme? This cannot be undone.")) return;
    setError(null);
    try {
      const res = await fetch("/api/admin/theme", { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to reset theme.");
      setTheme(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reset theme.");
    }
  }

  if (!theme) return <p className="text-muted">Loading…</p>;

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-semibold text-ink">Theme &amp; Colors</h1>
      <p className="text-sm text-muted">
        Colors here update CSS variables used across the entire public site automatically. If a chosen color would be hard to read, body text
        on top of it is switched to black or white automatically so it always stays legible.
      </p>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <ColorField label="Primary color" value={theme.primaryColor} onChange={(v) => setTheme({ ...theme, primaryColor: v })} />
      <ColorField label="Secondary / accent color" value={theme.secondaryColor} onChange={(v) => setTheme({ ...theme, secondaryColor: v })} />
      <ColorField label="Surface / background tint" value={theme.surfaceColor} onChange={(v) => setTheme({ ...theme, surfaceColor: v })} />

      <div>
        <label className={labelClass}>Font style</label>
        <select
          className="mt-1 rounded-card border border-border px-3 py-2"
          value={theme.fontPreset}
          onChange={(e) => setTheme({ ...theme, fontPreset: e.target.value as ThemeSettings["fontPreset"] })}
        >
          {FONT_PRESETS.map((preset) => (
            <option key={preset} value={preset}>
              {preset}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3">
        <button type="button" disabled={saving} onClick={handleSave} className={buttonPrimaryClass}>
          {saving ? "Saving…" : "Save Theme"}
        </button>
        <button type="button" onClick={handleReset} className={buttonSecondaryClass}>
          Reset to Default Theme
        </button>
      </div>
      {saved && <p className="text-sm text-primary">Saved. Refresh the public site to see changes.</p>}
    </div>
  );
}
