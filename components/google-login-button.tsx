"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function GoogleLoginButton() {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function continueWithGoogle() {
    setError("");
    setIsLoading(true);
    window.location.assign("/api/auth/google");
  }

  return (
    <>
      <button
        type="button"
        onClick={continueWithGoogle}
        disabled={isLoading}
        className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-[#050510] shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? "Opening Google..." : "Continue with Google"}
        <ArrowRight className="h-4 w-4" />
      </button>
      {error ? (
        <p className="mt-3 text-sm leading-5 text-rose-200">{error}</p>
      ) : null}
    </>
  );
}
