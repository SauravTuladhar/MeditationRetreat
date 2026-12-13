import type { MetadataRoute } from "next";
import { pagesStore, postsStore } from "@/lib/storage/collections";
import { siteUrl } from "@/lib/seo";

// Same reason as every other force-dynamic route in this app: the
// Supabase client fetches with cache: "no-store", which Next.js treats
// as a build-time error unless the route is explicitly opted out of
// static generation.
export const revalidate = 0;

const SLUG_TO_PATH: Record<string, string> = { home: "/" };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [pages, posts] = await Promise.all([pagesStore.list(), postsStore.list()]);

  const pageEntries = pages
    .filter((p) => p.status === "published")
    .map((p) => ({
      url: `${base}${SLUG_TO_PATH[p.slug] ?? `/${p.slug}`}`,
      lastModified: p.updatedAt,
    }));

  const postEntries = posts
    .filter((p) => p.status === "published")
    .map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.publishDate,
    }));

  return [...pageEntries, ...postEntries];
}
