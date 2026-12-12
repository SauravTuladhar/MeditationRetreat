import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { getPublishedPageBySlug } from "@/lib/pages";

// Catches any page an admin created dynamically through the Page Builder.
// Next.js resolves the static routes (/, /teachers, /about, /blog, ...)
// before falling back to this dynamic segment, so reserved slugs never
// reach here.
export default async function CustomPage({ params }: { params: { slug: string } }) {
  const page = await getPublishedPageBySlug(params.slug);
  if (!page) notFound();
  return (
    <div>
      <h1 className="mb-8 text-3xl font-semibold text-ink">{page.title}</h1>
      <BlockRenderer blocks={page.blocks} />
    </div>
  );
}
