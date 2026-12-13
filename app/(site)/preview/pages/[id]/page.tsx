import { notFound, redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { pagesStore } from "@/lib/storage/collections";
import PageDocBody from "@/components/PageDocBody";
import PreviewBanner from "@/components/PreviewBanner";

// Staff-only: looks a page up by id with no draft/published filter, so a
// draft can be reviewed before it's published. Deliberately separate from
// getPublishedPageBySlug (used by every live route) -- visitor-facing
// draft gating is untouched by this route's existence.
export const dynamic = "force-dynamic";

export default async function PreviewPagePage({ params }: { params: { id: string } }) {
  if (!getSessionUser()) redirect("/admin/login");

  const page = await pagesStore.get(params.id);
  if (!page) notFound();

  return (
    <div>
      <PreviewBanner status={page.status} />
      {page.usesFixedTemplate ? (
        <p className="text-muted">
          &ldquo;{page.title}&rdquo; uses a fixed template (its real content comes from the {page.slug} admin section, not this page&apos;s
          blocks) — there&apos;s nothing draft-specific to preview here beyond its title and navigation settings.
        </p>
      ) : (
        <PageDocBody page={page} />
      )}
    </div>
  );
}
