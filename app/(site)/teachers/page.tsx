import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { getPublishedPageBySlug } from "@/lib/pages";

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
