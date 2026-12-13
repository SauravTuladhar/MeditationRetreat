import { notFound } from "next/navigation";
import { postsStore } from "@/lib/storage/collections";
import { renderMarkdownLite } from "@/lib/markdown";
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

  return (
    <article>
      <p className="text-xs uppercase tracking-wide text-secondary">
        {new Date(post.publishDate).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-ink">{post.title}</h1>
      {post.tags.length > 0 && (
        <ul className="mt-3 flex gap-2">
          {post.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
              {tag}
            </li>
          ))}
        </ul>
      )}
      {post.coverImage && <img src={post.coverImage} alt="" className="mt-6 w-full rounded-card object-cover" />}

      {post.mediaEmbed && (
        <div className="mt-6 rounded-card border border-border bg-white/40 p-4">
          {/^.*\.(mp4|webm|ogg)$/i.test(post.mediaEmbed) ? (
            <video controls className="w-full rounded-card" src={post.mediaEmbed} />
          ) : (
            <audio controls className="w-full" src={post.mediaEmbed} />
          )}
        </div>
      )}

      <div className="prose-dharma mt-6 text-on-surface" dangerouslySetInnerHTML={{ __html: renderMarkdownLite(post.body) }} />

      <a href="/blog" className="mt-10 inline-block text-sm font-medium text-primary underline">
        ← Back to all teachings
      </a>
    </article>
  );
}
