import { postsStore, retreatsStore, pagesStore, galleryImagesStore } from "@/lib/storage/collections";

export default async function AdminDashboardPage() {
  const [posts, retreats, pages, images] = await Promise.all([
    postsStore.list(),
    retreatsStore.list(),
    pagesStore.list(),
    galleryImagesStore.list(),
  ]);

  const stats = [
    { label: "Published posts", value: posts.filter((p) => p.status === "published").length },
    { label: "Draft posts", value: posts.filter((p) => p.status === "draft").length },
    { label: "Upcoming retreats", value: retreats.filter((r) => !r.archived).length },
    { label: "Published pages", value: pages.filter((p) => p.status === "published").length },
    { label: "Gallery photos", value: images.length },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">Welcome back</h1>
      <p className="mt-2 text-muted">Here&apos;s a snapshot of the site&apos;s content.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-card border border-border bg-white/40 p-5">
            <p className="text-2xl font-semibold text-ink">{stat.value}</p>
            <p className="text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
