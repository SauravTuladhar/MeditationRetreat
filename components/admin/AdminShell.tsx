import LogoutButton from "./LogoutButton";

const NAV_LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/blog", label: "Blog & Dharma Media" },
  { href: "/admin/retreats", label: "Retreats & Sessions" },
  { href: "/admin/timetable", label: "Daily Timetable" },
  { href: "/admin/pages", label: "Pages & Layouts" },
  { href: "/admin/gallery", label: "Media / Gallery" },
  { href: "/admin/donations", label: "Donations" },
  { href: "/admin/inquiries", label: "Contact Inquiries" },
  { href: "/admin/theme", label: "Theme & Colors" },
  { href: "/admin/locales", label: "Site Text / Labels" },
];

export default function AdminShell({ children, unreadInquiries = 0 }: { children: React.ReactNode; unreadInquiries?: number }) {
  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-border bg-white/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <p className="font-semibold text-ink">Center Admin</p>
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
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="shrink-0">
                <a href={link.href} className="flex items-center gap-2 whitespace-nowrap rounded-card px-3 py-2 text-sm font-medium text-ink hover:bg-primary/10">
                  {link.label}
                  {link.href === "/admin/inquiries" && unreadInquiries > 0 && (
                    <span className="rounded-full bg-primary px-1.5 py-0.5 text-xs text-on-primary">{unreadInquiries}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
