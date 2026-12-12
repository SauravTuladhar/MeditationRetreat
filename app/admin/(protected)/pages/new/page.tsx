"use client";

import { useState } from "react";
import { layoutPresets } from "@/blocks/meta";
import { randomId } from "@/lib/randomId";
import PageBuilder from "@/components/admin/PageBuilder";

export default function NewPagePage() {
  const [presetKey, setPresetKey] = useState<keyof typeof layoutPresets>("blank");
  const [started, setStarted] = useState(false);

  if (!started) {
    return (
      <div className="max-w-md">
        <h1 className="mb-4 text-2xl font-semibold text-ink">New Page</h1>
        <label className="block text-sm font-medium text-ink">Start from a layout</label>
        <select
          className="mt-1 w-full rounded-card border border-border px-3 py-2"
          value={presetKey}
          onChange={(e) => setPresetKey(e.target.value as keyof typeof layoutPresets)}
        >
          {Object.entries(layoutPresets).map(([key, preset]) => (
            <option key={key} value={key}>
              {preset.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="motion-safe-transition mt-4 rounded-full bg-primary px-5 py-2 font-medium text-on-primary hover:opacity-90"
        >
          Continue
        </button>
      </div>
    );
  }

  const preset = layoutPresets[presetKey];
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-ink">New Page</h1>
      <PageBuilder
        initial={{
          slug: "",
          title: "New Page",
          status: "draft",
          navPlacement: "hidden",
          navLabel: "",
          blocks: preset.blocks.map((b) => ({ id: randomId(), type: b.type, props: b.props })),
        }}
      />
    </div>
  );
}
