import type { Metadata } from "next";
import "@/styles/globals.css";
import { siteUrl } from "@/lib/seo";

// Intentionally static (not generateMetadata reading siteIdentityStore):
// a dynamic fetch here forces the whole app -- including the auto-generated
// /_not-found page, which Next always needs a static shell for -- into
// dynamic rendering and breaks `next build`. Every real content page already
// gets the live org name via buildMetadata() (lib/seo.ts), which only runs
// inside the already-dynamic (site) layout; this fallback only shows for
// 404s and admin-only routes that don't set their own title.
export const metadata: Metadata = {
  title: "Serene Mountain Sangha",
  description: "A meditation center and retreat space.",
  metadataBase: new URL(siteUrl()),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-surface text-on-surface">{children}</body>
    </html>
  );
}
