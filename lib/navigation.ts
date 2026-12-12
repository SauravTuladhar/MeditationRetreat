import { pagesStore } from "@/lib/storage/collections";
import type { NavPlacement, PageDoc } from "@/lib/types";

export interface NavItem {
  href: string;
  label: string;
}

function slugToHref(slug: string): string {
  return slug === "home" ? "/" : `/${slug}`;
}

function matchesPlacement(page: PageDoc, placement: NavPlacement): boolean {
  if (page.status !== "published") return false;
  if (page.navPlacement === "hidden") return false;
  return page.navPlacement === placement || page.navPlacement === "both";
}

/** Builds header/footer nav purely from published PageDocs -- there is no
 * separate "menu" data structure to keep in sync. Toggling a page's
 * status or nav placement in the admin Page Builder is immediately
 * reflected in both navs on next render. */
export async function getNavigation(): Promise<{ header: NavItem[]; footer: NavItem[] }> {
  const pages = await pagesStore.list();
  const toItem = (page: PageDoc): NavItem => ({ href: slugToHref(page.slug), label: page.navLabel || page.title });

  const header = pages.filter((p) => matchesPlacement(p, "header")).map(toItem);
  const footer = pages.filter((p) => matchesPlacement(p, "footer")).map(toItem);

  return { header, footer };
}
