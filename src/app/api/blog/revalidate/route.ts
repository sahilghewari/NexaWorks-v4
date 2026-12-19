import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { supabaseAsUser } from "@/lib/blog/supabase";
import { SLUG_RE } from "@/lib/blog/types";

/**
 * Called by the admin dashboard after a post is saved, published or deleted, so the public
 * blog shows the change straight away instead of waiting for the next timed refresh.
 * Only a signed-in blog editor can trigger it.
 */
export async function POST(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const db = supabaseAsUser(token);
  if (!db) return NextResponse.json({ error: "Blog not configured" }, { status: 503 });

  const { data: isEditor, error } = await db.rpc("is_blog_editor");
  if (error || !isEditor) return NextResponse.json({ error: "Not allowed" }, { status: 403 });

  const body = (await req.json().catch(() => ({}))) as { slugs?: unknown };
  const slugs = Array.isArray(body.slugs) ? body.slugs.filter((s): s is string => typeof s === "string" && SLUG_RE.test(s)) : [];

  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  for (const slug of slugs.slice(0, 10)) revalidatePath(`/blog/${slug}`);

  return NextResponse.json({ ok: true, revalidated: ["/blog", ...slugs.map((s) => `/blog/${s}`)] });
}
