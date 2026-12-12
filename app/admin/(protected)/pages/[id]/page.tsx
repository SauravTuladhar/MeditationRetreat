import { notFound } from "next/navigation";
import { pagesStore } from "@/lib/storage/collections";
import PageBuilder from "@/components/admin/PageBuilder";

export default async function EditPagePage({ params }: { params: { id: string } }) {
  const page = await pagesStore.get(params.id);
  if (!page) notFound();
  const { id, updatedAt, ...initial } = page;
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-ink">Edit Page</h1>
      <PageBuilder pageId={id} initial={initial} />
    </div>
  );
}
