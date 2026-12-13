import { notFound } from "next/navigation";
import { postsStore } from "@/lib/storage/collections";
import { getPublishedPageBySlug } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

const PAGE_SIZE = 6;

export async function generateMetadata() {
  const page = await getPublishedPageBySlug("blog");
  return buildMetadata({ title: page?.title ?? "Teachings & Media", path: "/blog" });
}

export default async function BlogIndexPage({ searchParams }: { searchParams: { tag?: string; page?: string } }) {
  const page = await getPublishedPageBySlug("blog");
  if (!page) notFound();

  const allPosts = await postsStore.list();
  const published = allPosts
    .filter((p) => p.status === "published")
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

  const tags = Array.from(new Set(published.flatMap((p) => p.tags))).sort();
  const activeTag = searchParams.tag;
  const filtered = activeTag ? published.filter((p) => p.tags.includes(activeTag)) : published;

  const pageNumber = Math.max(1, Number(searchParams.page) || 1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((pageNumber - 1) * PAGE_SIZE, pageNumber * PAGE_SIZE);

  return (
    <div>
      <h1 className="text-3xl font-semibold text-ink">{page.title}</h1>

      {tags.length > 0 && (
        <nav aria-label="Filter by tag" className="mt-6 flex flex-wrap gap-2">
          <a
            href="/blog"
            className={`rounded-full border px-3 py-1 text-sm ${!activeTag ? "border-primary bg-primary text-on-primary" : "border-border"}`}
          >
            All
          </a>
          {tags.map((tag) => (
            <a
              key={tag}
              href={`/blog?tag=${encodeURIComponent(tag)}`}
              className={`rounded-full border px-3 py-1 text-sm ${activeTag === tag ? "border-primary bg-primary text-on-primary" : "border-border"}`}
            >
              {tag}
            </a>
          ))}
        </nav>
      )}

      {pageItems.length === 0 ? (
        <p className="mt-8 text-muted">No teachings have been published yet.</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {pageItems.map((post) => (
            <li key={post.id} className="overflow-hidden rounded-card border border-border bg-white/40">
              {post.coverImage ? (
                <img src={post.coverImage} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
              ) : (
                <div className="aspect-[16/9] w-full bg-border" aria-hidden="true" />
              )}
              <div className="p-5">
                <p className="text-xs uppercase tracking-wide text-secondary">
                  {new Date(post.publishDate).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{post.title}</h2>
                <p className="mt-2 text-sm text-muted">{post.summary}</p>
                <a href={`/blog/${post.slug}`} className="motion-safe-transition mt-3 inline-block text-sm font-medium text-primary underline">
                  Read more
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-8 flex gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <a
              key={n}
              href={`/blog?${activeTag ? `tag=${encodeURIComponent(activeTag)}&` : ""}page=${n}`}
              aria-current={n === pageNumber ? "page" : undefined}
              className={`rounded-card border px-3 py-1 text-sm ${n === pageNumber ? "border-primary bg-primary text-on-primary" : "border-border"}`}
            >
              {n}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
