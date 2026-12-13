"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { BlogPost } from "@/lib/types";
import ImageUploadField from "./ImageUploadField";
import { inputClass, labelClass, buttonPrimaryClass, buttonSecondaryClass } from "./formStyles";

type Draft = Omit<BlogPost, "id">;

const BLANK: Draft = {
  slug: "",
  title: "",
  coverImage: "",
  summary: "",
  body: "",
  mediaEmbed: "",
  tags: [],
  status: "draft",
  publishDate: new Date().toISOString().slice(0, 10),
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function BlogForm({ postId, initial }: { postId?: string; initial?: Draft }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(initial ?? BLANK);
  const [tagsText, setTagsText] = useState((initial?.tags ?? []).join(", "));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  async function handleSave(status: "draft" | "published") {
    setSaving(true);
    setError(null);
    const payload: Draft = {
      ...draft,
      status,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    try {
      const res = await fetch(postId ? `/api/admin/blog/${postId}` : "/api/admin/blog", {
        method: postId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Save failed.");
      }
      router.push("/admin/blog");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <label className={labelClass}>Title</label>
        <input
          className={inputClass}
          value={draft.title}
          onChange={(e) => {
            const title = e.target.value;
            update("title", title);
            if (!postId && (draft.slug === "" || draft.slug === slugify(draft.title))) {
              update("slug", slugify(title));
            }
          }}
        />
      </div>
      <div>
        <label className={labelClass}>Slug (URL)</label>
        <input className={inputClass} value={draft.slug} onChange={(e) => update("slug", slugify(e.target.value))} />
      </div>
      <ImageUploadField label="Cover image" value={draft.coverImage} onChange={(url) => update("coverImage", url)} />
      <div>
        <label className={labelClass}>Summary</label>
        <textarea className={inputClass} rows={2} value={draft.summary} onChange={(e) => update("summary", e.target.value)} />
      </div>
      <div>
        <label className={labelClass}>Body</label>
        <p className="text-xs text-muted">Plain paragraphs. Blank line = new paragraph. **bold**, *italic*, [link](https://...), and "# Heading" are supported.</p>
        <textarea className={inputClass} rows={10} value={draft.body} onChange={(e) => update("body", e.target.value)} />
      </div>
      <div>
        <label className={labelClass}>Audio / video Dharma talk URL (optional)</label>
        <input className={inputClass} value={draft.mediaEmbed ?? ""} onChange={(e) => update("mediaEmbed", e.target.value)} />
      </div>
      <div>
        <label className={labelClass}>Tags (comma separated)</label>
        <input className={inputClass} value={tagsText} onChange={(e) => setTagsText(e.target.value)} />
      </div>
      <div>
        <label className={labelClass}>Publish date</label>
        <input type="date" className={inputClass} value={draft.publishDate.slice(0, 10)} onChange={(e) => update("publishDate", e.target.value)} />
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex gap-3">
        <button type="button" disabled={saving} onClick={() => handleSave("draft")} className={buttonSecondaryClass}>
          Save as Draft
        </button>
        <button type="button" disabled={saving} onClick={() => handleSave("published")} className={buttonPrimaryClass}>
          Publish
        </button>
        {postId && (
          <a href={`/preview/blog/${postId}`} target="_blank" rel="noreferrer" className={buttonSecondaryClass}>
            Preview ↗
          </a>
        )}
      </div>
    </div>
  );
}
