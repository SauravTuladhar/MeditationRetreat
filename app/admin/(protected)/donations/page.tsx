"use client";

import { useEffect, useState } from "react";
import type { DonationSettings } from "@/lib/types";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { inputClass, labelClass, buttonPrimaryClass } from "@/components/admin/formStyles";

const BLANK: DonationSettings = {
  intro: "",
  externalDonateLink: "",
  qrCodeImage: "",
  bank: { accountName: "", bankName: "", accountNumber: "", branchOrSwift: "", referenceNote: "" },
};

export default function AdminDonationsPage() {
  const [settings, setSettings] = useState<DonationSettings>(BLANK);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/admin/donations")
      .then((res) => res.json())
      .then(setSettings);
  }, []);

  async function handleSave() {
    setSaving(true);
    await fetch("/api/admin/donations", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-xl space-y-5">
      <h1 className="text-2xl font-semibold text-ink">Donations</h1>

      <div>
        <label className={labelClass}>Intro text</label>
        <textarea className={inputClass} rows={3} value={settings.intro} onChange={(e) => setSettings({ ...settings, intro: e.target.value })} />
      </div>
      <div>
        <label className={labelClass}>External donate link</label>
        <input className={inputClass} value={settings.externalDonateLink ?? ""} onChange={(e) => setSettings({ ...settings, externalDonateLink: e.target.value })} />
      </div>
      <ImageUploadField label="QR code image" value={settings.qrCodeImage ?? ""} onChange={(url) => setSettings({ ...settings, qrCodeImage: url })} />

      <h2 className="text-lg font-semibold text-ink">Bank Transfer Details</h2>
      {(
        [
          ["accountName", "Account name"],
          ["bankName", "Bank name"],
          ["accountNumber", "Account number / IBAN"],
          ["branchOrSwift", "Branch / SWIFT"],
          ["referenceNote", "Reference note"],
        ] as const
      ).map(([key, label]) => (
        <div key={key}>
          <label className={labelClass}>{label}</label>
          <input
            className={inputClass}
            value={settings.bank[key] ?? ""}
            onChange={(e) => setSettings({ ...settings, bank: { ...settings.bank, [key]: e.target.value } })}
          />
        </div>
      ))}

      <button type="button" disabled={saving} onClick={handleSave} className={buttonPrimaryClass}>
        {saving ? "Saving…" : "Save"}
      </button>
      {saved && <p className="text-sm text-primary">Saved.</p>}
    </div>
  );
}
