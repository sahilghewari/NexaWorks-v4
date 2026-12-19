import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase for the blog. Only the public URL and anon key are used: they are safe in the
 * browser because row-level security (supabase/blog-schema.sql) decides what each visitor
 * can read or write. No service-role key is needed anywhere.
 */
const URL = process.env.NEXT_PUBLIC_BLOG_SUPABASE_URL ?? "";
const ANON = process.env.NEXT_PUBLIC_BLOG_SUPABASE_KEY ?? "";

export const blogConfigured = Boolean(URL && ANON);

let browserClient: SupabaseClient | null = null;

/** Signed-in client for the admin dashboard (keeps the session in the browser). */
export function supabaseBrowser(): SupabaseClient {
  if (!blogConfigured) throw new Error("Supabase is not configured: set NEXT_PUBLIC_BLOG_SUPABASE_URL and NEXT_PUBLIC_BLOG_SUPABASE_KEY.");
  browserClient ??= createClient(URL, ANON, {
    auth: { persistSession: true, autoRefreshToken: true, storageKey: "muster-blog-admin" },
  });
  return browserClient;
}

/** Anonymous client for server rendering: it can only see published posts. */
export function supabasePublic(): SupabaseClient | null {
  if (!blogConfigured) return null;
  return createClient(URL, ANON, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** A client acting as a specific signed-in user, from their access token (server routes). */
export function supabaseAsUser(accessToken: string): SupabaseClient | null {
  if (!blogConfigured) return null;
  return createClient(URL, ANON, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}

export const BLOG_BUCKET = "blog-images";
