"use client";

import { usePathname } from "next/navigation";
import type { SessionUser } from "@/lib/auth/session";
import LogoutButton from "./LogoutButton";

const BASE_NAV_LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/blog", label: "Blog & Dharma Media" },
  { href: "/admin/retreats", label: "Retreats & Sessions" },
  { href: "/admin/timetable", label: "Daily Timetable" },
  { href: "/admin/pages", label: "Pages & Layouts" },
  { href: "/admin/gallery", label: "Media / Gallery" },
  { href: "/admin/donations", label: "Donations" },
  { href: "/admin/inquiries", label: "Contact Inquiries" },
  { href: "/admin/branding", label: "Branding" },
  { href: "/admin/theme", label: "Theme & Colors" },
  { href: "/admin/locales", label: "Site Text / Labels" },
  { href: "/admin/account", label: "My Account" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminShell({
  children,
  user,
  unreadInquiries = 0,
}: {
  children: React.ReactNode;
  user: SessionUser;
  unreadInquiries?: number;
}) {
  const pathname = usePathname();
  const navLinks = user.role === "owner" ? [...BASE_NAV_LINKS, { href: "/admin/users", label: "Users" }] : BASE_NAV_LINKS;

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-border bg-white/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="font-semibold text-ink">Center Admin</p>
            <p className="text-xs text-muted">
              Signed in as {user.email} ({user.role})
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" target="_blank" rel="noreferrer" className="text-sm underline">
              View site ↗
            </a>
            <LogoutButton />
          </div>
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:flex-row sm:px-6">
        <nav aria-label="Admin sections" className="shrink-0 sm:w-56">
          <ul className="flex flex-row gap-2 overflow-x-auto sm:flex-col">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href} className="shrink-0">
                  <a
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2 whitespace-nowrap rounded-card px-3 py-2 text-sm font-medium hover:bg-primary/10 ${
                      active ? "bg-primary/10 text-primary" : "text-ink"
                    }`}
                  >
                    {link.label}
                    {link.href === "/admin/inquiries" && unreadInquiries > 0 && (
                      <span className="rounded-full bg-primary px-1.5 py-0.5 text-xs text-on-primary">{unreadInquiries}</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
