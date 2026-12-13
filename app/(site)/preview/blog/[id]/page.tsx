import { notFound, redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { postsStore } from "@/lib/storage/collections";
import BlogPostBody from "@/components/BlogPostBody";
import PreviewBanner from "@/components/PreviewBanner";

// Staff-only: looks a post up by id with no draft/published filter, so a
// draft can be reviewed before it's published. Deliberately separate from
// the published-only filter every live blog route uses -- visitor-facing
// draft gating is untouched by this route's existence.
export const dynamic = "force-dynamic";

export default async function PreviewBlogPostPage({ params }: { params: { id: string } }) {
  if (!getSessionUser()) redirect("/admin/login");

  const post = await postsStore.get(params.id);
  if (!post) notFound();

  return (
    <div>
      <PreviewBanner status={post.status} />
      <BlogPostBody post={post} />
    </div>
  );
}
