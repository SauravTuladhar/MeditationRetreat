import type { NavItem } from "@/lib/navigation";

export default function SiteFooter({ items, siteName, footerNote }: { items: NavItem[]; siteName: string; footerNote: string }) {
  return (
    <footer className="mt-16 border-t border-border bg-white/40">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-semibold text-ink">{siteName}</p>
            <p className="mt-1 text-sm text-muted">{footerNote}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-4 text-sm font-medium">
              {items.map((item) => (
                <li key={item.href}>
                  <a className="hover:text-primary" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-8 text-xs text-muted">© {new Date().getFullYear()} {siteName}</p>
      </div>
    </footer>
  );
}
