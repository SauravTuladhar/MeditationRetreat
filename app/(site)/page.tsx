import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { getPublishedPageBySlug } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const page = await getPublishedPageBySlug("home");
  return buildMetadata({ title: page?.title ?? "Home", path: "/" });
}

export default async function HomePage() {
  const page = await getPublishedPageBySlug("home");
  if (!page) notFound();
  return <BlockRenderer blocks={page.blocks} />;
}
