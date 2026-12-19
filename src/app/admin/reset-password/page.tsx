"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAdmin } from "@/components/admin/AdminShell";

/** Where invite and "forgot password" emails land: the link signs you in, then you set a password here. */
export default function ResetPasswordPage() {
  const { db } = useAdmin();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 10) return setError("Use at least 10 characters.");
    setBusy(true);
    const { error } = await db.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(error.message);
    router.push("/admin");
  };

  return (
    <div className="adm-page adm-narrow">
      <h1>Set your password</h1>
      <form onSubmit={save} className="adm-card">
        <label className="adm-field">
          <span>New password</span>
          <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="adm-error">{error}</p>}
        <button className="adm-btn is-primary" disabled={busy}>
          {busy ? "Saving…" : "Save password"}
        </button>
      </form>
    </div>
  );
}
