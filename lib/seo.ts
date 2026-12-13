import type { Metadata } from "next";
import { siteIdentityStore } from "@/lib/storage/collections";

export function siteUrl(): string {
  // trim() guards against a stray space from a dashboard paste (see
  // lib/storage/supabaseClient.ts for how badly that can silently
  // break a URL); trailing slash is stripped since callers append
  // their own leading "/".
  const raw = process.env.SITE_URL?.trim() || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

/** Shared shape for every public page's generateMetadata -- title gets
 * the site name appended, description falls back to the root layout's
 * default, and an OG image/canonical path are set only when given. */
export async function buildMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description?: string;
  path: string;
  image?: string;
}): Promise<Metadata> {
  const { name: siteName } = await siteIdentityStore.read();
  return {
    title: `${title} | ${siteName}`,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      url: path,
      images: image ? [{ url: image }] : undefined,
    },
  };
}
