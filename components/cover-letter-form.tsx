"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, FileText, Loader2, LockKeyhole } from "lucide-react";
import { DownloadButtons } from "@/components/download-buttons";

type CoverLetterResult = {
  coverLetter: string;
  tips: string[];
};

const inputClass =
  "mt-2 w-full rounded-md border border-white/12 bg-white/[0.06] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-500 focus:border-sky-300/70 focus:bg-white/[0.09]";

export function CoverLetterForm() {
  const [form, setForm] = useState({
    targetRole: "",
    companyName: "",
    resumeDetails: "",
    jobDescription: "",
  });
  const [result, setResult] = useState<CoverLetterResult | null>(null);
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
      const response = await fetch("/api/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Unable to generate.");
      setResult(payload as CoverLetterResult);
      await fetch("/api/cover-letters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          generated_content: (payload as CoverLetterResult).coverLetter,
          target_role: form.targetRole,
          company_name: form.companyName,
        }),
      }).catch(() => null);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Unable to generate this cover letter.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.88fr_1.12fr]">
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
          placeholder="Data Analyst"
        />

        <label className="mt-5 block text-sm font-medium text-white" htmlFor="companyName">
          Company name
        </label>
        <input
          id="companyName"
          value={form.companyName}
          onChange={(event) =>
            setForm((current) => ({ ...current, companyName: event.target.value }))
          }
          className={`${inputClass} h-12 py-0`}
          placeholder="Company you are applying to"
        />

        <label className="mt-5 block text-sm font-medium text-white" htmlFor="resumeDetails">
          Resume details
        </label>
        <textarea
          id="resumeDetails"
          value={form.resumeDetails}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              resumeDetails: event.target.value,
            }))
          }
          className={`${inputClass} min-h-44 resize-y`}
          placeholder="Paste 3-5 lines about your skills, projects, internship, work experience, or achievements."
        />

        <label className="mt-5 block text-sm font-medium text-white" htmlFor="jobDescription">
          Job description
        </label>
        <textarea
          id="jobDescription"
          value={form.jobDescription}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              jobDescription: event.target.value,
            }))
          }
          className={`${inputClass} min-h-32 resize-y`}
          placeholder="Paste the most important requirements from the job post."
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
              Writing letter
            </>
          ) : (
            <>
              Generate Cover Letter
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <section className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-6">
        {result ? (
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Cover letter preview
            </h2>
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.05] p-5">
              <p className="whitespace-pre-line text-sm leading-7 text-zinc-200">
                {result.coverLetter.split("\n\n").slice(0, 2).join("\n\n")}
              </p>
            </div>
            <div className="relative mt-5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] p-5">
              <div className={plan === "free" ? "blur-[3px]" : ""}>
                <p className="whitespace-pre-line text-sm leading-7 text-zinc-200">
                  {result.coverLetter}
                </p>
                <div className="mt-5 rounded-xl border border-sky-200/16 bg-sky-300/8 p-4">
                  <h3 className="text-sm font-semibold text-sky-100">
                    Before sending
                  </h3>
                  <div className="mt-3 space-y-2">
                    {result.tips.map((tip) => (
                      <p key={tip} className="text-sm leading-6 text-sky-50">
                        {tip}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="mt-5">
                  <DownloadButtons
                    title="Shortlist AI Cover Letter"
                    filenameBase="shortlist-ai-cover-letter"
                    sections={[
                      {
                        heading: "Cover Letter",
                        lines: result.coverLetter.split("\n").filter(Boolean),
                      },
                      { heading: "Before Sending", lines: result.tips },
                    ]}
                  />
                </div>
              </div>
              {plan === "free" ? (
              <div className="absolute inset-0 grid place-items-center bg-[#070b18]/58 p-5 text-center backdrop-blur-[1px]">
                <div>
                  <LockKeyhole className="mx-auto h-7 w-7 text-sky-200" />
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    Full cover letter is locked
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">
                    Unlock the full downloadable PDF/DOCX version with Starter
                    or Pro.
                  </p>
                  <Link
                    href="/pricing"
                    className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-5 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40"
                  >
                    Unlock Full Cover Letter
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="grid min-h-full place-items-center rounded-xl border border-white/10 bg-white/[0.04] p-8 text-center">
            <div>
              <FileText className="mx-auto h-8 w-8 text-sky-300" />
              <h2 className="mt-5 text-2xl font-semibold text-white">
                Your cover letter appears here.
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Add the role, company, and a few resume details. Keep it
                concise and relevant.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
