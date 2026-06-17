"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogOut, UserCircle2 } from "lucide-react";

type AuthState = {
  user: {
    email: string;
    full_name: string | null;
  } | null;
  plan: "free" | "starter" | "pro";
};

export function AuthNav() {
  const [auth, setAuth] = useState<AuthState | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((payload) => setAuth(payload as AuthState))
      .catch(() => setAuth({ user: null, plan: "free" }));
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.assign("/");
  }

  if (!auth) {
    return (
      <div className="h-10 w-24 rounded-md border border-white/10 bg-white/[0.04]" />
    );
  }

  if (!auth.user) {
    return (
      <Link
        href="/login"
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-white px-3 text-sm font-semibold text-[#07080d] transition hover:bg-zinc-200 sm:px-4"
      >
        Login
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/dashboard"
        className="hidden h-10 items-center gap-2 rounded-md border border-white/12 bg-white/[0.06] px-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:inline-flex"
      >
        <UserCircle2 className="h-4 w-4 text-sky-200" />
        Dashboard
      </Link>
      <button
        type="button"
        onClick={logout}
        className="grid h-10 w-10 place-items-center rounded-md border border-white/12 bg-white/[0.06] text-zinc-300 transition hover:bg-white/10 hover:text-white"
        aria-label="Logout"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}
