import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { getPublishedPageBySlug } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const page = await getPublishedPageBySlug("gallery");
  return buildMetadata({ title: page?.title ?? "Gallery", path: "/gallery" });
}

export default async function GalleryPage() {
  const page = await getPublishedPageBySlug("gallery");
  if (!page) notFound();
  return (
    <div>
      <h1 className="mb-8 text-3xl font-semibold text-ink">{page.title}</h1>
      <BlockRenderer blocks={page.blocks} />
    </div>
  );
}
