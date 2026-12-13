"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/navigation";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader({
  items,
  siteName,
  logoUrl,
}: {
  items: NavItem[];
  siteName: string;
  logoUrl?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface sm:static">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="/" className="flex items-center gap-2 text-lg font-semibold text-ink">
          {logoUrl ? <img src={logoUrl} alt={siteName} className="h-8 w-auto" /> : siteName}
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
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <a
                    className={`motion-safe-transition hover:text-primary ${
                      active ? "text-primary underline underline-offset-4" : ""
                    }`}
                    aria-current={active ? "page" : undefined}
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      {open && (
        <nav id="primary-navigation" aria-label="Primary (mobile)" className="border-t border-border px-4 pb-4 sm:hidden">
          <ul className="flex flex-col gap-3 pt-3 text-sm font-medium">
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <a
                    className={`block py-1 ${active ? "text-primary underline underline-offset-4" : ""}`}
                    aria-current={active ? "page" : undefined}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
