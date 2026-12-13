"use client";

import { useEffect, useState } from "react";
import type { PageDoc } from "@/lib/types";
import { buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/formStyles";

export default function AdminPagesPage() {
  const [pages, setPages] = useState<PageDoc[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/pages")
      .then((res) => res.json())
      .then(setPages)
      .catch(() => setError("Failed to load pages."));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-ink">Pages &amp; Layouts</h1>
        <a href="/admin/pages/new" className={buttonPrimaryClass}>
          New Page
        </a>
      </div>
      <p className="mt-2 text-sm text-muted">
        Edit any page&apos;s content, draft/publish status, and where it shows up in navigation. Built-in pages are marked &ldquo;Locked&rdquo;
        and can&apos;t be deleted.
      </p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {!pages ? (
        <p className="mt-6 text-muted">Loading…</p>
      ) : (
        <ul className="mt-6 divide-y divide-border rounded-card border border-border bg-white/40">
          {pages.map((page) => (
            <li key={page.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium text-ink">
                  {page.title} {page.locked && <span className="text-xs text-muted">(Locked)</span>}
                </p>
                <p className="text-xs text-muted">
                  /{page.slug === "home" ? "" : page.slug} · {page.status} · nav: {page.navPlacement}
                </p>
              </div>
              <a href={`/admin/pages/${page.id}`} className={buttonSecondaryClass}>
                Edit
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
