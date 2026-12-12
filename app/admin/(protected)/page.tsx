import { postsStore, retreatsStore, pagesStore, galleryImagesStore, inquiriesStore } from "@/lib/storage/collections";

export default async function AdminDashboardPage() {
  const [posts, retreats, pages, images, inquiries] = await Promise.all([
    postsStore.list(),
    retreatsStore.list(),
    pagesStore.list(),
    galleryImagesStore.list(),
    inquiriesStore.list(),
  ]);

  const stats = [
    { label: "Published posts", value: posts.filter((p) => p.status === "published").length },
    { label: "Draft posts", value: posts.filter((p) => p.status === "draft").length },
    { label: "Upcoming retreats", value: retreats.filter((r) => !r.archived).length },
    { label: "Published pages", value: pages.filter((p) => p.status === "published").length },
    { label: "Gallery photos", value: images.length },
    { label: "New inquiries", value: inquiries.filter((i) => !i.read).length, href: "/admin/inquiries" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">Welcome back</h1>
      <p className="mt-2 text-muted">Here&apos;s a snapshot of the site&apos;s content.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const content = (
            <>
              <p className="text-2xl font-semibold text-ink">{stat.value}</p>
              <p className="text-sm text-muted">{stat.label}</p>
            </>
          );
          return stat.href ? (
            <a key={stat.label} href={stat.href} className="motion-safe-transition rounded-card border border-border bg-white/40 p-5 hover:bg-primary/10">
              {content}
            </a>
          ) : (
            <div key={stat.label} className="rounded-card border border-border bg-white/40 p-5">
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
