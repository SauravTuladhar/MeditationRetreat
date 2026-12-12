"use client";

import { useEffect, useState } from "react";
import type { BlogPost } from "@/lib/types";
import { buttonPrimaryClass, buttonDangerClass, buttonSecondaryClass } from "@/components/admin/formStyles";

export default function AdminBlogListPage() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);

  async function load() {
    const res = await fetch("/api/admin/blog");
    setPosts(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function togglePublish(post: BlogPost) {
    await fetch(`/api/admin/blog/${post.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: post.status === "published" ? "draft" : "published" }),
    });
    load();
  }

  async function remove(post: BlogPost) {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    await fetch(`/api/admin/blog/${post.id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-ink">Blog &amp; Dharma Media</h1>
        <a href="/admin/blog/new" className={buttonPrimaryClass}>
          New Post
        </a>
      </div>

      {!posts ? (
        <p className="mt-6 text-muted">Loading…</p>
      ) : posts.length === 0 ? (
        <p className="mt-6 text-muted">No posts yet.</p>
      ) : (
        <ul className="mt-6 divide-y divide-border rounded-card border border-border bg-white/40">
          {posts
            .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
            .map((post) => (
              <li key={post.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-medium text-ink">{post.title}</p>
                  <p className="text-xs text-muted">
                    {post.publishDate} · {post.status === "published" ? "Published" : "Draft"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <a href={`/admin/blog/${post.id}`} className={buttonSecondaryClass}>
                    Edit
                  </a>
                  <button type="button" onClick={() => togglePublish(post)} className={buttonSecondaryClass}>
                    {post.status === "published" ? "Unpublish" : "Publish"}
                  </button>
                  <button type="button" onClick={() => remove(post)} className={buttonDangerClass}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
