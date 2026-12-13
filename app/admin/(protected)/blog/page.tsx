"use client";

import { useEffect, useState } from "react";
import type { BlogPost } from "@/lib/types";
import { buttonPrimaryClass, buttonDangerClass, buttonSecondaryClass } from "@/components/admin/formStyles";

export default function AdminBlogListPage() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/blog");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load posts.");
      setPosts(data as BlogPost[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load posts.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function togglePublish(post: BlogPost) {
    setError(null);
    try {
      const res = await fetch(`/api/admin/blog/${post.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: post.status === "published" ? "draft" : "published" }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to update post.");
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update post.");
    }
  }

  async function remove(post: BlogPost) {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    setError(null);
    try {
      const res = await fetch(`/api/admin/blog/${post.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete post.");
      }
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete post.");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-ink">Blog &amp; Dharma Media</h1>
        <a href="/admin/blog/new" className={buttonPrimaryClass}>
          New Post
        </a>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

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
