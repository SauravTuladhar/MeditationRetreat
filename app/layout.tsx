import type { Metadata } from "next";
import "@/styles/globals.css";
import { siteUrl } from "@/lib/seo";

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
