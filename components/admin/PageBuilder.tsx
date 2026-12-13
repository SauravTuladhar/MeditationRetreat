"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { randomId } from "@/lib/randomId";
import { blockMetaRegistry as blockRegistry, blockTypeNames } from "@/blocks/meta";
import type { BlockInstance, NavPlacement, PageDoc, PublishStatus } from "@/lib/types";
import BlockPropsForm from "./BlockPropsForm";
import { inputClass, labelClass, buttonPrimaryClass, buttonSecondaryClass, buttonDangerClass } from "./formStyles";

type Draft = Omit<PageDoc, "id" | "updatedAt">;

function defaultPropsFor(type: string): Record<string, unknown> {
  const parsed = blockRegistry[type]?.schema.safeParse({});
  return parsed && parsed.success ? (parsed.data as Record<string, unknown>) : {};
}

export default function PageBuilder({ pageId, initial }: { pageId?: string; initial: Draft }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(initial);
  const [openBlockId, setOpenBlockId] = useState<string | null>(initial.blocks[0]?.id ?? null);
  const [addingType, setAddingType] = useState(blockTypeNames[0]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateBlocks(blocks: BlockInstance[]) {
    setDraft((d) => ({ ...d, blocks }));
  }

  function addBlock() {
    const block: BlockInstance = { id: randomId(), type: addingType, props: defaultPropsFor(addingType) };
    updateBlocks([...draft.blocks, block]);
    setOpenBlockId(block.id);
  }

  function removeBlock(id: string) {
    updateBlocks(draft.blocks.filter((b) => b.id !== id));
  }

  function moveBlock(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= draft.blocks.length) return;
    const next = [...draft.blocks];
    [next[index], next[target]] = [next[target], next[index]];
    updateBlocks(next);
  }

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(pageId ? `/api/admin/pages/${pageId}` : "/api/admin/pages", {
        method: pageId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Save failed.");
      }
      router.push("/admin/pages");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!pageId) return;
    if (!confirm(`Delete page "${draft.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/pages/${pageId}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Delete failed.");
      return;
    }
    router.push("/admin/pages");
    router.refresh();
  }

  return (
    <div className="max-w-3xl space-y-8">
      <section className="space-y-4 rounded-card border border-border bg-white/40 p-5">
        <h2 className="text-lg font-semibold text-ink">Page Metadata</h2>
        <div>
          <label className={labelClass}>Title</label>
          <input className={inputClass} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Slug (URL path)</label>
          <input
            className={inputClass}
            value={draft.slug}
            disabled={draft.locked}
            onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
          />
          {draft.locked && <p className="mt-1 text-xs text-muted">This built-in page&apos;s slug can&apos;t be changed.</p>}
        </div>
        <div>
          <label className={labelClass}>Navigation label (optional, defaults to title)</label>
          <input className={inputClass} value={draft.navLabel ?? ""} onChange={(e) => setDraft({ ...draft, navLabel: e.target.value })} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Show in navigation</label>
            <select
              className={inputClass}
              value={draft.navPlacement}
              onChange={(e) => setDraft({ ...draft, navPlacement: e.target.value as NavPlacement })}
            >
              <option value="header">Header</option>
              <option value="footer">Footer</option>
              <option value="both">Header &amp; Footer</option>
              <option value="hidden">Hidden / Draft</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Status</label>
            <select className={inputClass} value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as PublishStatus })}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>
      </section>

      {draft.usesFixedTemplate ? (
        <p className="rounded-card border border-dashed border-border p-4 text-sm text-muted">
          This page uses a fixed template ({draft.slug}) -- manage its content from its own admin section. Only the metadata above applies here.
        </p>
      ) : (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-ink">Blocks</h2>
          <div className="space-y-3">
            {draft.blocks.map((block, index) => {
              const definition = blockRegistry[block.type];
              const isOpen = openBlockId === block.id;
              return (
                <div key={block.id} className="rounded-card border border-border bg-white/40">
                  <div className="flex items-center justify-between p-3">
                    <button type="button" onClick={() => setOpenBlockId(isOpen ? null : block.id)} className="text-left font-medium text-ink">
                      {isOpen ? "▾" : "▸"} {definition?.label ?? block.type}
                    </button>
                    <div className="flex gap-1">
                      <button type="button" disabled={index === 0} onClick={() => moveBlock(index, -1)} className={buttonSecondaryClass} aria-label="Move up">
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === draft.blocks.length - 1}
                        onClick={() => moveBlock(index, 1)}
                        className={buttonSecondaryClass}
                        aria-label="Move down"
                      >
                        ↓
                      </button>
                      <button type="button" onClick={() => removeBlock(block.id)} className={buttonDangerClass}>
                        Remove
                      </button>
                    </div>
                  </div>
                  {isOpen && definition && (
                    <div className="border-t border-border p-4">
                      <BlockPropsForm
                        fields={definition.fields}
                        values={block.props}
                        onChange={(props) => updateBlocks(draft.blocks.map((b) => (b.id === block.id ? { ...b, props } : b)))}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <select className={inputClass} value={addingType} onChange={(e) => setAddingType(e.target.value)} style={{ marginTop: 0 }}>
              {blockTypeNames.map((type) => (
                <option key={type} value={type}>
                  {blockRegistry[type].label}
                </option>
              ))}
            </select>
            <button type="button" onClick={addBlock} className={buttonSecondaryClass}>
              Add Block
            </button>
          </div>
        </section>
      )}

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex gap-3">
        <button type="button" disabled={saving} onClick={handleSave} className={buttonPrimaryClass}>
          {saving ? "Saving…" : "Save Page"}
        </button>
        {pageId && (
          <a href={`/preview/pages/${pageId}`} target="_blank" rel="noreferrer" className={buttonSecondaryClass}>
            Preview ↗
          </a>
        )}
        {pageId && !draft.locked && (
          <button type="button" onClick={handleDelete} className={buttonDangerClass}>
            Delete Page
          </button>
        )}
      </div>
    </div>
  );
}
