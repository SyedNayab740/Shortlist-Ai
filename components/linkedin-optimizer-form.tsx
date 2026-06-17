"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Loader2, LockKeyhole, Sparkles } from "lucide-react";

type LinkedInResult = {
  score: number;
  improvedHeadline: string;
  improvedAbout: string;
  improvedExperience: string;
  keywordSuggestions: string[];
  profileTips: string[];
};

const inputClass =
  "mt-2 w-full rounded-md border border-white/12 bg-white/[0.06] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-500 focus:border-sky-300/70 focus:bg-white/[0.09]";

export function LinkedInOptimizerForm() {
  const [form, setForm] = useState({
    headline: "",
    about: "",
    experience: "",
    skills: "",
    targetRole: "Software Engineer",
  });
  const [result, setResult] = useState<LinkedInResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<"free" | "starter" | "pro">("free");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((payload: { plan?: "free" | "starter" | "pro" }) => {
        if (payload.plan) setPlan(payload.plan);
      })
      .catch(() => null);
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/linkedin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Unable to optimize.");
      setResult(payload as LinkedInResult);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Unable to improve this LinkedIn profile.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 shadow-2xl shadow-violet-950/25 backdrop-blur-2xl sm:p-6"
      >
        <label className="text-sm font-medium text-white" htmlFor="targetRole">
          Target role
        </label>
        <input
          id="targetRole"
          value={form.targetRole}
          onChange={(event) =>
            setForm((current) => ({ ...current, targetRole: event.target.value }))
          }
          className={`${inputClass} h-12 py-0`}
          placeholder="Frontend Developer"
        />

        <label className="mt-5 block text-sm font-medium text-white" htmlFor="headline">
          LinkedIn headline
        </label>
        <input
          id="headline"
          value={form.headline}
          onChange={(event) =>
            setForm((current) => ({ ...current, headline: event.target.value }))
          }
          className={`${inputClass} h-12 py-0`}
          placeholder="Student | React Developer | Open to opportunities"
        />

        <label className="mt-5 block text-sm font-medium text-white" htmlFor="about">
          About section
        </label>
        <textarea
          id="about"
          value={form.about}
          onChange={(event) =>
            setForm((current) => ({ ...current, about: event.target.value }))
          }
          className={`${inputClass} min-h-32 resize-y`}
          placeholder="Paste your current About section"
        />

        <label className="mt-5 block text-sm font-medium text-white" htmlFor="experience">
          Experience section
        </label>
        <textarea
          id="experience"
          value={form.experience}
          onChange={(event) =>
            setForm((current) => ({ ...current, experience: event.target.value }))
          }
          className={`${inputClass} min-h-32 resize-y`}
          placeholder="Paste 2-4 experience or project bullets"
        />

        <label className="mt-5 block text-sm font-medium text-white" htmlFor="skills">
          Skills
        </label>
        <input
          id="skills"
          value={form.skills}
          onChange={(event) =>
            setForm((current) => ({ ...current, skills: event.target.value }))
          }
          className={`${inputClass} h-12 py-0`}
          placeholder="React, JavaScript, SQL, Communication"
        />

        {error ? (
          <p className="mt-4 rounded-lg border border-red-300/20 bg-red-400/10 p-3 text-sm text-red-100">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-5 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:shadow-fuchsia-500/25 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Improving profile
            </>
          ) : (
            <>
              Improve My LinkedIn
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <section className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-6">
        {result ? (
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-white">
                LinkedIn Profile Score
              </h2>
              <span className="rounded-md bg-gradient-to-r from-fuchsia-400 to-sky-300 px-3 py-2 text-sm font-semibold text-white">
                {result.score}/100
              </span>
            </div>
            <div className="mt-6 space-y-5">
              <ResultBlock title="Free preview: improved headline" copy={result.improvedHeadline} />
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] p-4">
                <div className={plan === "free" ? "blur-[3px]" : ""}>
                  <ResultText title="Recruiter-friendly About section" copy={result.improvedAbout} />
                  <div className="mt-5">
                    <ResultText title="Stronger experience wording" copy={result.improvedExperience} />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(result.keywordSuggestions.length
                      ? result.keywordSuggestions
                      : ["No major gaps found"]
                    ).map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-md border border-sky-200/18 bg-sky-300/8 px-3 py-2 text-sm text-sky-100"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                {plan === "free" ? (
                <div className="absolute inset-0 grid place-items-center bg-[#070b18]/55 p-5 text-center backdrop-blur-[1px]">
                  <div>
                    <LockKeyhole className="mx-auto h-7 w-7 text-sky-200" />
                    <h3 className="mt-3 text-lg font-semibold text-white">
                      Full LinkedIn optimization is locked
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-300">
                      Unlock the complete About rewrite, experience wording,
                      keywords, and profile tips.
                    </p>
                    <Link
                      href="/pricing"
                      className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-5 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40"
                    >
                      Unlock Full LinkedIn Optimization
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid min-h-full place-items-center rounded-xl border border-white/10 bg-white/[0.04] p-8 text-center">
            <div>
              <Sparkles className="mx-auto h-8 w-8 text-sky-300" />
              <h2 className="mt-5 text-2xl font-semibold text-white">
                Your improved LinkedIn copy appears here.
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Paste your current profile sections and get a cleaner,
                recruiter-aware version.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function ResultBlock({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
      <ResultText title={title} copy={copy} />
    </div>
  );
}

function ResultText({ title, copy }: { title: string; copy: string }) {
  return (
    <>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <p className="mt-3 whitespace-pre-line text-sm leading-6 text-zinc-300">
        {copy}
      </p>
    </>
  );
}
