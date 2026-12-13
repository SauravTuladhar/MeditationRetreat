"use client";

import { useEffect, useState } from "react";
import type { SiteIdentitySettings } from "@/lib/types";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { inputClass, labelClass, buttonPrimaryClass } from "@/components/admin/formStyles";

export default function AdminBrandingPage() {
  const [identity, setIdentity] = useState<SiteIdentitySettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/branding")
      .then((res) => res.json())
      .then(setIdentity)
      .catch(() => setError("Failed to load branding settings."));
  }, []);

  async function handleSave() {
    if (!identity) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/branding", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(identity),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Save failed.");
      setIdentity(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  if (!identity) return <p className="text-muted">Loading…</p>;

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-semibold text-ink">Branding</h1>
      <p className="text-sm text-muted">
        The organization name and logo shown in the site header, footer, and page titles. Leave the logo blank to show the text name instead.
      </p>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <div>
        <label className={labelClass}>Organization name</label>
        <input className={inputClass} value={identity.name} onChange={(e) => setIdentity({ ...identity, name: e.target.value })} />
      </div>

      <ImageUploadField label="Logo" value={identity.logoUrl ?? ""} onChange={(url) => setIdentity({ ...identity, logoUrl: url })} />

      <button type="button" disabled={saving} onClick={handleSave} className={buttonPrimaryClass}>
        {saving ? "Saving…" : "Save"}
      </button>
      {saved && <p className="text-sm text-primary">Saved. Refresh the public site to see changes.</p>}
    </div>
  );
}
