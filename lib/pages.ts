import { pagesStore } from "@/lib/storage/collections";
import type { PageDoc } from "@/lib/types";

/** Reserved slugs have a dedicated route file and a fixed template, but
 * still carry a normal PageDoc for title/nav metadata so they show up
 * consistently in the admin Pages list and the generated navigation. */
export const RESERVED_SLUGS = ["home", "teachers", "about", "blog", "gallery", "contact", "donations"];

export async function getPageBySlug(slug: string): Promise<PageDoc | null> {
  const pages = await pagesStore.list();
  return pages.find((p) => p.slug === slug) ?? null;
}

/** A published page, or null if it doesn't exist or is still a draft --
 * used by public routes so a draft page 404s for visitors. */
export async function getPublishedPageBySlug(slug: string): Promise<PageDoc | null> {
  const page = await getPageBySlug(slug);
  if (!page || page.status !== "published") return null;
  return page;
}
