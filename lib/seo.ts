import type { Metadata } from "next";

const SITE_NAME = "Serene Mountain Sangha";

export function siteUrl(): string {
  return process.env.SITE_URL || "http://localhost:3000";
}

/** Shared shape for every public page's generateMetadata -- title gets
 * the site name appended, description falls back to the root layout's
 * default, and an OG image/canonical path are set only when given. */
export function buildMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description?: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      images: image ? [{ url: image }] : undefined,
    },
  };
}
