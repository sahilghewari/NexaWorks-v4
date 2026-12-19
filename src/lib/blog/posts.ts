import { supabasePublic } from "./supabase";
import type { BlogPost } from "./types";

/** Server-side reads for the public blog. Row-level security returns published posts only. */

const LIST_FIELDS =
  "id, slug, title, excerpt, cover_image, tags, author_name, status, published_at, created_at, updated_at, content, seo_title, seo_description";

export async function listPublishedPosts(): Promise<BlogPost[]> {
  const db = supabasePublic();
  if (!db) return [];
  const { data, error } = await db
    .from("blog_posts")
    .select(LIST_FIELDS)
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) {
    console.error("[blog] list failed:", error.message);
    return [];
  }
  return (data ?? []) as BlogPost[];
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  const db = supabasePublic();
  if (!db) return null;
  const { data, error } = await db
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) {
    console.error("[blog] get failed:", error.message);
    return null;
  }
  return (data as BlogPost) ?? null;
}
