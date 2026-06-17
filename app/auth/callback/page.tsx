"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { getBrowserSupabaseClient } from "@/lib/supabase-client";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Signing you in...");

  useEffect(() => {
    async function createAppSession({
      accessToken,
      refreshToken,
      expiresIn,
    }: {
      accessToken: string;
      refreshToken: string;
      expiresIn?: string | number;
    }) {
      return fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_token: accessToken,
          refresh_token: refreshToken,
          expires_in: expiresIn,
        }),
      });
    }

    async function saveSession() {
      let supabase: ReturnType<typeof getBrowserSupabaseClient>;
      try {
        supabase = getBrowserSupabaseClient();
      } catch {
        setMessage("Login is not configured correctly. Please try again later.");
        window.setTimeout(() => router.replace("/login"), 1600);
        return;
      }

      const search = new URLSearchParams(window.location.search);
      const callbackError =
        search.get("error_description") ?? search.get("error");

      if (callbackError) {
        setMessage("Login could not be completed. Please try again.");
        window.setTimeout(() => router.replace("/login"), 1600);
        return;
      }

      const code = search.get("code");
      if (code) {
        const { data, error } = await supabase.auth.exchangeCodeForSession(code);
        const session = data.session;

        if (error || !session?.access_token || !session.refresh_token) {
          setMessage("Login could not be completed. Please try again.");
          window.setTimeout(() => router.replace("/login"), 1600);
          return;
        }

        const response = await createAppSession({
          accessToken: session.access_token,
          refreshToken: session.refresh_token,
          expiresIn: session.expires_in,
        });

        if (!response.ok) {
          setMessage("Login could not be completed. Please try again.");
          window.setTimeout(() => router.replace("/login"), 1600);
          return;
        }

        const redirectTo =
          sessionStorage.getItem("shortlistai:postLoginRedirect") ??
          "/dashboard";
        sessionStorage.removeItem("shortlistai:postLoginRedirect");
        router.replace(redirectTo);
        return;
      }

      const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      const accessToken = hash.get("access_token");
      const refreshToken = hash.get("refresh_token");
      const expiresIn = hash.get("expires_in") ?? undefined;

      if (!accessToken || !refreshToken) {
        setMessage("Login could not be completed. Please try again.");
        window.setTimeout(() => router.replace("/login"), 1400);
        return;
      }

      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });

      if (error) {
        setMessage("Login could not be completed. Please try again.");
        window.setTimeout(() => router.replace("/login"), 1400);
        return;
      }

      const response = await createAppSession({
        accessToken,
        refreshToken,
        expiresIn,
      });

      if (!response.ok) {
        setMessage("Login could not be completed. Please try again.");
        window.setTimeout(() => router.replace("/login"), 1400);
        return;
      }

      const redirectTo =
        sessionStorage.getItem("shortlistai:postLoginRedirect") ?? "/dashboard";
      sessionStorage.removeItem("shortlistai:postLoginRedirect");
      router.replace(redirectTo);
    }

    void saveSession();
  }, [router]);

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#050510] px-5 text-white">
      <BrandBackground />
      <div className="relative max-w-md rounded-2xl border border-white/12 bg-white/[0.07] p-8 text-center shadow-2xl shadow-violet-950/25 backdrop-blur-2xl">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-sky-200" />
        <h1 className="mt-5 text-2xl font-semibold">{message}</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">
          Your Shortlist AI account is being prepared.
        </p>
      </div>
    </main>
  );
}
