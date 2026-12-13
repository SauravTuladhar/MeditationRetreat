"use client";

import { useRef, useState } from "react";
import { resizeImageFile } from "@/lib/images/clientResize";
import GalleryPickerModal from "./GalleryPickerModal";
import { buttonSecondaryClass } from "./formStyles";

export default function ImageUploadField({
  label,
  value,
  onChange,
  helpText,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  helpText?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const resized = await resizeImageFile(file).catch(() => file);
      const formData = new FormData();
      formData.append("file", resized);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label className="block text-sm font-medium text-ink">{label}</label>
      {helpText && <p className="text-xs text-muted">{helpText}</p>}
      <div className="mt-1 flex items-center gap-3">
        {value ? (
          <img src={value} alt="" className="h-16 w-16 rounded-card border border-border object-cover" />
        ) : (
          <div className="h-16 w-16 rounded-card border border-dashed border-border" />
        )}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <input ref={inputRef} type="file" accept="image/*" onChange={handleFileChange} className="text-sm" />
            <button type="button" onClick={() => setPickerOpen(true)} className={`${buttonSecondaryClass} px-3 py-1 text-xs`}>
              Choose from gallery
            </button>
          </div>
          <input
            type="text"
            placeholder="or paste an image URL"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-56 rounded-card border border-border px-2 py-1 text-xs"
          />
        </div>
      </div>
      {uploading && <p className="mt-1 text-xs text-muted">Uploading…</p>}
      {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
      {pickerOpen && (
        <GalleryPickerModal
          onSelect={(url) => {
            onChange(url);
            setPickerOpen(false);
          }}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  );
}
