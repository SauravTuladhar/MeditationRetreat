import { notFound } from "next/navigation";
import { postsStore } from "@/lib/storage/collections";
import BlogForm from "@/components/admin/BlogForm";

export default async function EditBlogPostPage({ params }: { params: { id: string } }) {
  const post = await postsStore.get(params.id);
  if (!post) notFound();
  const { id, ...initial } = post;
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-ink">Edit Post</h1>
      <BlogForm postId={id} initial={initial} />
    </div>
  );
}
