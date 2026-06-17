"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export function LeadCapture({ source = "homepage" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );

  async function submitLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source }),
    }).catch(() => null);

    if (response?.ok) {
      setStatus("saved");
      setEmail("");
    } else {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={submitLead}
      className="mt-6 flex flex-col gap-3 rounded-xl border border-white/12 bg-white/[0.06] p-3 shadow-xl shadow-black/20 backdrop-blur-2xl sm:flex-row"
    >
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter email for resume tips"
        className="h-11 min-w-0 flex-1 rounded-md border border-white/10 bg-white/[0.06] px-4 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-sky-300/70"
      />
      <button
        type="submit"
        disabled={status === "saving"}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "saving" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Saving
          </>
        ) : status === "saved" ? (
          <>
            <CheckCircle2 className="h-4 w-4" />
            Saved
          </>
        ) : (
          <>
            Get Updates
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
      {status === "error" ? (
        <p className="text-sm leading-6 text-rose-200 sm:self-center">
          Please try again.
        </p>
      ) : null}
    </form>
  );
}
