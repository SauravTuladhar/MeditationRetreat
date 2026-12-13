import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { getPublishedPageBySlug } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const page = await getPublishedPageBySlug("teachers");
  return buildMetadata({ title: page?.title ?? "Teachers", path: "/teachers" });
}

export default async function TeachersPage() {
  const page = await getPublishedPageBySlug("teachers");
  if (!page) notFound();
  return (
    <div>
      <h1 className="mb-8 text-3xl font-semibold text-ink">{page.title}</h1>
      <BlockRenderer blocks={page.blocks} />
    </div>
  );
}
