import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { getPublishedPageBySlug } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";
import InquiryForm from "@/components/InquiryForm";

export async function generateMetadata() {
  const page = await getPublishedPageBySlug("contact");
  return buildMetadata({ title: page?.title ?? "Contact", path: "/contact" });
}

export default async function ContactPage() {
  const page = await getPublishedPageBySlug("contact");
  if (!page) notFound();
  return (
    <div className="space-y-12">
      <h1 className="text-3xl font-semibold text-ink">{page.title}</h1>
      <BlockRenderer blocks={page.blocks} />
      <section>
        <h2 className="mb-4 text-2xl font-semibold text-ink">Send an Inquiry</h2>
        <InquiryForm />
      </section>
    </div>
  );
}
