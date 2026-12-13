import { notFound } from "next/navigation";
import { postsStore } from "@/lib/storage/collections";
import BlogPostBody from "@/components/BlogPostBody";
import { buildMetadata } from "@/lib/seo";

async function findPublishedPost(slug: string) {
  const posts = await postsStore.list();
  return posts.find((p) => p.slug === slug && p.status === "published") ?? null;
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await findPublishedPost(params.slug);
  if (!post) return buildMetadata({ title: "Not Found", path: `/blog/${params.slug}` });
  return buildMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    image: post.coverImage || undefined,
  });
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await findPublishedPost(params.slug);
  if (!post) notFound();
  return <BlogPostBody post={post} />;
}
