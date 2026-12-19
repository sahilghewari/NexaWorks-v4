"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminShell";
import { formatDate, type BlogPost } from "@/lib/blog/types";

type Filter = "all" | "published" | "draft";

export default function AdminPostsPage() {
  const { db, revalidate } = useAdmin();
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");

  useEffect(() => {
    void db
      .from("blog_posts")
      .select("id, slug, title, excerpt, status, published_at, updated_at, author_name, tags, cover_image")
      .order("updated_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message);
        setPosts((data ?? []) as BlogPost[]);
      });
  }, [db]);

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (posts ?? []).filter(
      (p) =>
        (filter === "all" || p.status === filter) &&
        (!term || p.title.toLowerCase().includes(term) || p.tags.some((t) => t.toLowerCase().includes(term))),
    );
  }, [posts, filter, q]);

  const counts = useMemo(
    () => ({
      all: posts?.length ?? 0,
      published: posts?.filter((p) => p.status === "published").length ?? 0,
      draft: posts?.filter((p) => p.status === "draft").length ?? 0,
    }),
    [posts],
  );

  const remove = async (p: BlogPost) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const { error } = await db.from("blog_posts").delete().eq("id", p.id);
    if (error) return setError(error.message);
    setPosts((all) => (all ?? []).filter((x) => x.id !== p.id));
    if (p.status === "published") void revalidate([p.slug]);
  };

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <h1>Posts</h1>
          <p>Write, edit and publish posts on mustercs.com/blog.</p>
        </div>
        <Link href="/admin/posts/new" className="adm-btn is-primary">
          <Plus size={16} /> New post
        </Link>
      </div>

      <div className="adm-toolbar">
        <div className="adm-tabs" role="tablist" aria-label="Filter posts">
          {(["all", "published", "draft"] as Filter[]).map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}>
              {f === "all" ? "All" : f === "published" ? "Published" : "Drafts"} <span>{counts[f]}</span>
            </button>
          ))}
        </div>
        <label className="adm-search">
          <Search size={15} />
          <input placeholder="Search titles and tags" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      {error && <p className="adm-error">{error}</p>}

      {posts === null ? (
        <p className="adm-muted">Loading posts…</p>
      ) : shown.length === 0 ? (
        <div className="adm-empty">
          <p>{posts.length === 0 ? "No posts yet." : "No posts match."}</p>
          {posts.length === 0 && (
            <Link href="/admin/posts/new" className="adm-btn is-primary">
              <Plus size={16} /> Write the first post
            </Link>
          )}
        </div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Author</th>
                <th>Published</th>
                <th>Last edited</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {shown.map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link href={`/admin/posts/${p.id}`} className="adm-title-link">
                      {p.title || "Untitled"}
                    </Link>
                    <small>/blog/{p.slug}</small>
                  </td>
                  <td>
                    <span className={`adm-badge is-${p.status}`}>{p.status === "published" ? "Published" : "Draft"}</span>
                  </td>
                  <td>{p.author_name || "None"}</td>
                  <td>{formatDate(p.published_at) || "Not yet"}</td>
                  <td>{formatDate(p.updated_at)}</td>
                  <td className="adm-actions">
                    <Link href={`/admin/posts/${p.id}`} className="adm-icon-btn" aria-label="Edit" title="Edit">
                      <Pencil size={15} />
                    </Link>
                    {p.status === "published" && (
                      <a
                        href={`/blog/${p.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="adm-icon-btn"
                        aria-label="View on site"
                        title="View on site"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                    <button className="adm-icon-btn is-danger" onClick={() => void remove(p)} aria-label="Delete" title="Delete">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
