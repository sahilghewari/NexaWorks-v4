"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { ExternalLink, Eye, EyeOff, FileText, LogOut, Plus } from "lucide-react";
import { MusterMark } from "@/components/brand/MusterMark";
import { blogConfigured, supabaseBrowser } from "@/lib/blog/supabase";
import "./admin.css";

type AdminCtx = { db: SupabaseClient; session: Session; revalidate: (slugs: string[]) => Promise<void> };
const Ctx = createContext<AdminCtx | null>(null);

export function useAdmin(): AdminCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAdmin must be used inside AdminShell");
  return v;
}

type State = "loading" | "signed-out" | "not-editor" | "ready";

/** Wraps every /admin page: handles sign-in, checks the editors list, and draws the top bar. */
export default function AdminShell({ children }: { children: ReactNode }) {
  if (!blogConfigured) return <NotConfigured />;
  return <Shell>{children}</Shell>;
}

function Shell({ children }: { children: ReactNode }) {
  const db = supabaseBrowser();
  const pathname = usePathname();
  const [session, setSession] = useState<Session | null>(null);
  const [state, setState] = useState<State>("loading");

  const check = useCallback(
    async (s: Session | null) => {
      setSession(s);
      if (!s) return setState("signed-out");
      const { data } = await db.rpc("is_blog_editor");
      setState(data ? "ready" : "not-editor");
    },
    [db],
  );

  useEffect(() => {
    void db.auth.getSession().then(({ data }) => check(data.session));
    const { data: sub } = db.auth.onAuthStateChange((_e, s) => void check(s));
    return () => sub.subscription.unsubscribe();
  }, [db, check]);

  const revalidate = useCallback(
    async (slugs: string[]) => {
      const token = (await db.auth.getSession()).data.session?.access_token;
      if (!token) return;
      await fetch("/api/blog/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ slugs }),
      }).catch(() => undefined);
    },
    [db],
  );

  if (state === "loading") return <div className="adm-center">Loading…</div>;
  if (state === "signed-out") return <Login db={db} />;
  if (state === "not-editor" || !session)
    return (
      <div className="adm-center">
        <div className="adm-auth-card">
          <MusterMark height={28} />
          <h1>No editor access</h1>
          <p>
            You are signed in as <strong>{session?.user.email}</strong>, but this email is not on the blog editors list.
            Ask an admin to add it in Supabase (table <code>blog_editors</code>).
          </p>
          <button className="adm-btn" onClick={() => void db.auth.signOut()}>
            Sign out
          </button>
        </div>
      </div>
    );

  const nav = [
    { href: "/admin", label: "Posts", icon: FileText, on: pathname === "/admin" },
    { href: "/admin/posts/new", label: "New post", icon: Plus, on: pathname === "/admin/posts/new" },
  ];

  return (
    <Ctx.Provider value={{ db, session, revalidate }}>
      <div className="adm">
        <header className="adm-top">
          <Link href="/admin" className="adm-brand">
            <MusterMark height={22} /> <span>Blog admin</span>
          </Link>
          <nav className="adm-nav">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={n.on ? "is-on" : ""}>
                <n.icon size={15} /> {n.label}
              </Link>
            ))}
            <a href="/blog" target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} /> View blog
            </a>
          </nav>
          <div className="adm-user">
            <span title={session.user.email ?? ""}>{session.user.email}</span>
            <button className="adm-icon-btn" onClick={() => void db.auth.signOut()} aria-label="Sign out" title="Sign out">
              <LogOut size={16} />
            </button>
          </div>
        </header>
        <main className="adm-main">{children}</main>
      </div>
    </Ctx.Provider>
  );
}

function Login({ db }: { db: SupabaseClient }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await db.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) setError(error.message);
  };

  return (
    <div className="adm-center">
      <form className="adm-auth-card" onSubmit={signIn}>
        <MusterMark height={28} />
        <h1>Sign in to the blog admin</h1>
        <p>For the Muster team. Sign in with the team login.</p>
        <label className="adm-field">
          <span>Email</span>
          <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="adm-field">
          <span>Password</span>
          <div className="adm-pass">
            <input
              type={showPass ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="adm-pass-eye"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? "Hide password" : "Show password"}
              title={showPass ? "Hide password" : "Show password"}
            >
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </label>
        {error && <p className="adm-error">{error}</p>}
        <button className="adm-btn is-primary adm-btn-wide" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function NotConfigured() {
  return (
    <div className="adm-center">
      <div className="adm-auth-card">
        <MusterMark height={28} />
        <h1>Blog admin is not connected yet</h1>
        <p>
          Add <code>NEXT_PUBLIC_BLOG_SUPABASE_URL</code> and <code>NEXT_PUBLIC_BLOG_SUPABASE_KEY</code> to the environment
          (<code>.env.local</code> locally, and in Vercel), then restart. See <code>supabase/README.md</code>.
        </p>
      </div>
    </div>
  );
}
