"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ExternalLink, ImagePlus, Trash2, X } from "lucide-react";
import { useAdmin } from "./AdminShell";
import { BLOG_BUCKET } from "@/lib/blog/supabase";
import { RESERVED_SLUGS, SLUG_RE, formatDate, readingMinutes, slugify, type BlogPost, type PostInput } from "@/lib/blog/types";

const MarkdownEditor = dynamic(() => import("./MarkdownEditor"), {
  ssr: false,
  loading: () => <div className="adm-md adm-md-loading">Loading editor…</div>,
});

const EMPTY: PostInput = {
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  cover_image: null,
  tags: [],
  author_name: "",
  seo_title: null,
  seo_description: null,
  status: "draft",
  published_at: null,
};

/** "2026-12-19T10:30" for a datetime-local input, in the browser's time zone. */
const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export default function PostEditor({ postId }: { postId?: string }) {
  const { db, session, revalidate } = useAdmin();
  const router = useRouter();
  const [post, setPost] = useState<PostInput>(EMPTY);
  const [saved, setSaved] = useState<PostInput>(EMPTY);
  const [id, setId] = useState<string | undefined>(postId);
  const [loaded, setLoaded] = useState(!postId);
  const [slugTouched, setSlugTouched] = useState(Boolean(postId));
  const [tagDraft, setTagDraft] = useState("");
  const [busy, setBusy] = useState<"" | "save" | "publish" | "unpublish" | "delete" | "upload">("");
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const coverInput = useRef<HTMLInputElement>(null);

  // Load an existing post, or prefill the author for a new one.
  useEffect(() => {
    if (postId) {
      void db
        .from("blog_posts")
        .select("*")
        .eq("id", postId)
        .maybeSingle()
        .then(({ data, error }) => {
          if (error || !data) {
            setMsg({ kind: "error", text: error?.message ?? "Post not found." });
            return;
          }
          const p = data as BlogPost;
          const input: PostInput = {
            slug: p.slug,
            title: p.title,
            excerpt: p.excerpt,
            content: p.content,
            cover_image: p.cover_image,
            tags: p.tags ?? [],
            author_name: p.author_name,
            seo_title: p.seo_title,
            seo_description: p.seo_description,
            status: p.status,
            published_at: p.published_at,
          };
          setPost(input);
          setSaved(input);
          setLastSavedAt(p.updated_at);
          setLoaded(true);
        });
    } else {
      void db
        .from("blog_editors")
        .select("name")
        .ilike("email", session.user.email ?? "")
        .maybeSingle()
        .then(({ data }) => {
          const name = (data as { name?: string } | null)?.name || session.user.email?.split("@")[0] || "";
          setPost((p) => ({ ...p, author_name: name }));
          setSaved((p) => ({ ...p, author_name: name }));
        });
    }
  }, [db, postId, session.user.email]);

  const dirty = useMemo(() => JSON.stringify(post) !== JSON.stringify(saved), [post, saved]);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = <K extends keyof PostInput>(key: K, value: PostInput[K]) => setPost((p) => ({ ...p, [key]: value }));

  const setTitle = (title: string) =>
    setPost((p) => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));

  const uploadImage = useCallback(
    async (file: File): Promise<string> => {
      if (!file.type.startsWith("image/")) throw new Error("Only images can be uploaded.");
      if (file.size > 5 * 1024 * 1024) throw new Error("Images must be under 5 MB.");
      const now = new Date();
      const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").slice(-60);
      const path = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${crypto.randomUUID().slice(0, 8)}-${safe}`;
      const { error } = await db.storage.from(BLOG_BUCKET).upload(path, file, { cacheControl: "31536000", upsert: false });
      if (error) throw new Error(error.message);
      return db.storage.from(BLOG_BUCKET).getPublicUrl(path).data.publicUrl;
    },
    [db],
  );

  const onCover = async (file?: File) => {
    if (!file) return;
    setBusy("upload");
    setMsg(null);
    try {
      set("cover_image", await uploadImage(file));
    } catch (e) {
      setMsg({ kind: "error", text: (e as Error).message });
    }
    setBusy("");
  };

  const addTag = (raw: string) => {
    const tags = raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (!tags.length) return;
    setPost((p) => ({ ...p, tags: Array.from(new Set([...p.tags, ...tags])).slice(0, 8) }));
    setTagDraft("");
  };

  const validate = (p: PostInput): string | null => {
    if (!p.title.trim()) return "Add a title.";
    if (!SLUG_RE.test(p.slug)) return "The URL slug can only use lowercase letters, numbers and single dashes.";
    if (RESERVED_SLUGS.includes(p.slug)) return "That URL is already used by another page. Pick a different slug.";
    if (p.status === "published") {
      if (!p.excerpt.trim()) return "Add a short summary before publishing. It shows on the blog list and in Google.";
      if (!p.content.trim()) return "The post is empty.";
    }
    return null;
  };

  const persist = async (next: PostInput, action: "save" | "publish" | "unpublish") => {
    const problem = validate(next);
    if (problem) return setMsg({ kind: "error", text: problem });
    setBusy(action);
    setMsg(null);
    const row = {
      ...next,
      title: next.title.trim(),
      excerpt: next.excerpt.trim(),
      seo_title: next.seo_title?.trim() || null,
      seo_description: next.seo_description?.trim() || null,
      updated_by: session.user.id,
    };
    const res = id
      ? await db.from("blog_posts").update(row).eq("id", id).select("*").single()
      : await db
          .from("blog_posts")
          .insert({ ...row, created_by: session.user.id })
          .select("*")
          .single();
    setBusy("");
    if (res.error) {
      const text =
        res.error.code === "23505" ? "Another post already uses this URL slug. Change the slug and try again." : res.error.message;
      return setMsg({ kind: "error", text });
    }
    const p = res.data as BlogPost;
    const fresh: PostInput = { ...next, published_at: p.published_at, status: p.status };
    setPost(fresh);
    setSaved(fresh);
    setLastSavedAt(p.updated_at);
    // Refresh the public pages for this slug and, if the slug changed, the old one too.
    const slugs = Array.from(new Set([p.slug, saved.slug].filter(Boolean)));
    if (p.status === "published" || saved.status === "published") void revalidate(slugs);
    setMsg({
      kind: "ok",
      text: action === "publish" ? "Published." : action === "unpublish" ? "Moved back to drafts." : "Saved.",
    });
    if (!id) {
      setId(p.id);
      // Update the address without reloading the editor, so the "Saved" note stays visible.
      window.history.replaceState(null, "", `/admin/posts/${p.id}`);
    }
  };

  const save = () => persist(post, "save");
  const publish = () => persist({ ...post, status: "published" }, "publish");
  const unpublish = () => persist({ ...post, status: "draft" }, "unpublish");

  // Cmd/Ctrl + S saves.
  const saveRef = useRef(save);
  useEffect(() => {
    saveRef.current = save;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        void saveRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const remove = async () => {
    if (!id || !window.confirm(`Delete "${post.title || "this post"}"? This cannot be undone.`)) return;
    setBusy("delete");
    const { error } = await db.from("blog_posts").delete().eq("id", id);
    setBusy("");
    if (error) return setMsg({ kind: "error", text: error.message });
    if (saved.status === "published") void revalidate([saved.slug]);
    router.push("/admin");
  };

  if (!loaded)
    return <div className="adm-page">{msg ? <p className="adm-error">{msg.text}</p> : <p className="adm-muted">Loading post…</p>}</div>;

  const isPublished = saved.status === "published" && Boolean(id);
  const scheduled = isPublished && saved.published_at && new Date(saved.published_at) > new Date();
  const seoTitle = post.seo_title || post.title || "Post title";
  const seoDesc = post.seo_description || post.excerpt || "A short summary of the post shows here in Google results.";

  return (
    <div className="adm-page adm-editor">
      <div className="adm-editor-head">
        <Link href="/admin" className="adm-back">
          <ArrowLeft size={16} /> All posts
        </Link>
        <div className="adm-editor-status">
          <span className={`adm-badge is-${saved.status}`}>
            {!id ? "New draft" : scheduled ? "Scheduled" : isPublished ? "Published" : "Draft"}
          </span>
          <span className="adm-muted">
            {dirty ? "Unsaved changes" : lastSavedAt ? `Saved ${new Date(lastSavedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : ""}
          </span>
        </div>
        <div className="adm-editor-actions">
          {isPublished && (
            <a href={`/blog/${saved.slug}`} target="_blank" rel="noopener noreferrer" className="adm-btn">
              <ExternalLink size={15} /> View
            </a>
          )}
          <button className="adm-btn" onClick={() => void save()} disabled={Boolean(busy)}>
            {busy === "save" ? "Saving…" : isPublished ? "Save changes" : "Save draft"}
          </button>
          {isPublished ? (
            <button className="adm-btn" onClick={() => void unpublish()} disabled={Boolean(busy)}>
              {busy === "unpublish" ? "Working…" : "Unpublish"}
            </button>
          ) : (
            <button className="adm-btn is-primary" onClick={() => void publish()} disabled={Boolean(busy)}>
              {busy === "publish" ? "Publishing…" : "Publish"}
            </button>
          )}
        </div>
      </div>

      {msg && <p className={msg.kind === "ok" ? "adm-ok" : "adm-error"}>{msg.text}</p>}

      <div className="adm-editor-grid">
        <section className="adm-editor-main">
          <textarea
            className="adm-title-input"
            placeholder="Post title"
            rows={1}
            value={post.title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <MarkdownEditor markdown={post.content} onChange={(md) => set("content", md)} uploadImage={uploadImage} />
          <p className="adm-muted adm-small">
            About {readingMinutes(post.content)} min read · Save with ⌘S / Ctrl+S
          </p>
        </section>

        <aside className="adm-editor-side">
          <div className="adm-card">
            <h2>Post details</h2>
            <label className="adm-field">
              <span>URL</span>
              <div className="adm-slug">
                <em>/blog/</em>
                <input
                  value={post.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", slugify(e.target.value.replace(/\s/g, "-")) + (e.target.value.endsWith("-") ? "-" : ""));
                  }}
                  onBlur={() => set("slug", slugify(post.slug))}
                />
              </div>
              {isPublished && post.slug !== saved.slug && (
                <small className="adm-warn">Changing the URL of a live post breaks links to the old one.</small>
              )}
            </label>

            <label className="adm-field">
              <span>
                Summary <small>{post.excerpt.length}/160</small>
              </span>
              <textarea
                rows={3}
                maxLength={300}
                value={post.excerpt}
                onChange={(e) => set("excerpt", e.target.value)}
                placeholder="One or two sentences. Shows on the blog list and in search results."
              />
            </label>

            <label className="adm-field">
              <span>Author</span>
              <input value={post.author_name} onChange={(e) => set("author_name", e.target.value)} />
            </label>

            <div className="adm-field">
              <span>Tags</span>
              <div className="adm-tags">
                {post.tags.map((t) => (
                  <span key={t} className="adm-tag">
                    {t}
                    <button
                      type="button"
                      aria-label={`Remove ${t}`}
                      onClick={() => setPost((p) => ({ ...p, tags: p.tags.filter((x) => x !== t) }))}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
                <input
                  value={tagDraft}
                  placeholder={post.tags.length ? "" : "Churn, Renewals"}
                  onChange={(e) => (e.target.value.includes(",") ? addTag(e.target.value) : setTagDraft(e.target.value))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag(tagDraft);
                    }
                  }}
                  onBlur={() => addTag(tagDraft)}
                />
              </div>
            </div>

            <label className="adm-field">
              <span>Publish date</span>
              <input
                type="datetime-local"
                value={toLocalInput(post.published_at)}
                onChange={(e) => set("published_at", e.target.value ? new Date(e.target.value).toISOString() : null)}
              />
              <small className="adm-muted">
                {post.published_at
                  ? new Date(post.published_at) > new Date()
                    ? `Goes live on ${formatDate(post.published_at)} once published.`
                    : `Shown as ${formatDate(post.published_at)}.`
                  : "Leave empty to use the moment you publish."}
              </small>
            </label>
          </div>

          <div className="adm-card">
            <h2>Cover image</h2>
            {post.cover_image ? (
              <div className="adm-cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.cover_image} alt="" />
                <div>
                  <button className="adm-btn" onClick={() => coverInput.current?.click()} disabled={busy === "upload"}>
                    Replace
                  </button>
                  <button className="adm-btn" onClick={() => set("cover_image", null)}>
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <button className="adm-drop" onClick={() => coverInput.current?.click()} disabled={busy === "upload"}>
                <ImagePlus size={20} />
                {busy === "upload" ? "Uploading…" : "Upload a cover image"}
                <small>1600 × 900 works best. Under 5 MB.</small>
              </button>
            )}
            <input
              ref={coverInput}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                void onCover(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>

          <div className="adm-card">
            <h2>Search engine listing</h2>
            <div className="adm-serp">
              <small>mustercs.com › blog › {post.slug || "your-post"}</small>
              <strong>{seoTitle.length > 60 ? `${seoTitle.slice(0, 58)}…` : seoTitle}</strong>
              <p>{seoDesc.length > 160 ? `${seoDesc.slice(0, 157)}…` : seoDesc}</p>
            </div>
            <label className="adm-field">
              <span>
                SEO title <small>{(post.seo_title ?? "").length}/60</small>
              </span>
              <input
                value={post.seo_title ?? ""}
                placeholder="Defaults to the post title"
                onChange={(e) => set("seo_title", e.target.value)}
              />
            </label>
            <label className="adm-field">
              <span>
                SEO description <small>{(post.seo_description ?? "").length}/160</small>
              </span>
              <textarea
                rows={3}
                value={post.seo_description ?? ""}
                placeholder="Defaults to the summary"
                onChange={(e) => set("seo_description", e.target.value)}
              />
            </label>
          </div>

          {id && (
            <button className="adm-btn is-danger adm-btn-wide" onClick={() => void remove()} disabled={Boolean(busy)}>
              <Trash2 size={15} /> {busy === "delete" ? "Deleting…" : "Delete post"}
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
