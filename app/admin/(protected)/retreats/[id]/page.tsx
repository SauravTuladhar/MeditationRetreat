import { notFound } from "next/navigation";
import { retreatsStore } from "@/lib/storage/collections";
import RetreatForm from "@/components/admin/RetreatForm";

export default async function EditRetreatPage({ params }: { params: { id: string } }) {
  const retreat = await retreatsStore.get(params.id);
  if (!retreat) notFound();
  const { id, ...initial } = retreat;
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-ink">Edit Retreat</h1>
      <RetreatForm retreatId={id} initial={initial} />
    </div>
  );
}
