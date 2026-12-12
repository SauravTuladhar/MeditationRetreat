"use client";

import { useState } from "react";
import type { NavItem } from "@/lib/navigation";

export default function SiteHeader({ items, siteName }: { items: NavItem[]; siteName: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="/" className="text-lg font-semibold text-ink">
          {siteName}
        </a>
        <button
          type="button"
          className="rounded-card border border-border px-3 py-2 text-sm sm:hidden"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Primary" className="hidden sm:block">
          <ul className="flex gap-6 text-sm font-medium">
            {items.map((item) => (
              <li key={item.href}>
                <a className="motion-safe-transition hover:text-primary" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {open && (
        <nav id="primary-navigation" aria-label="Primary (mobile)" className="border-t border-border px-4 pb-4 sm:hidden">
          <ul className="flex flex-col gap-3 pt-3 text-sm font-medium">
            {items.map((item) => (
              <li key={item.href}>
                <a className="block py-1" href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
