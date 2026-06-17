"use client";

import { useSearchParams } from "next/navigation";

export function LoginErrorNotice() {
  const searchParams = useSearchParams();
  const message =
    searchParams.get("error") === "supabase_config"
      ? (searchParams.get("message") ??
        "Google login is not configured correctly. Please try again later.")
      : "";

  if (!message) return null;

  return (
    <p className="mt-5 rounded-lg border border-rose-300/20 bg-rose-400/10 p-3 text-sm leading-6 text-rose-100">
      {message}
    </p>
  );
}
