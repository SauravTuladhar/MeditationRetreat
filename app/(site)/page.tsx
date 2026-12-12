import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { getPublishedPageBySlug } from "@/lib/pages";

export default async function HomePage() {
  const page = await getPublishedPageBySlug("home");
  if (!page) notFound();
  return <BlockRenderer blocks={page.blocks} />;
}
