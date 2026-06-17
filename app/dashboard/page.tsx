"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  FileText,
  Loader2,
  MailCheck,
  ShieldCheck,
} from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { DownloadButtons } from "@/components/download-buttons";
import { SiteHeader } from "@/components/site-header";
import { resumeSections, resumeTemplateName } from "@/lib/resume-output";
import type { GeneratedResume, ResumeTemplate } from "@/lib/types";

type DashboardData = {
  user: {
    email: string;
    full_name: string | null;
  };
  plan: "free" | "starter" | "pro";
  resumes: {
    id: string;
    score: number | null;
    target_role: string;
    template: ResumeTemplate | null;
    improved_resume: GeneratedResume | null;
    created_at: string;
  }[];
  coverLetters: {
    id: string;
    target_role: string;
    company_name: string | null;
    generated_content: string | null;
    created_at: string;
  }[];
  linkedinOptimizations?: {
    id: string;
    target_role: string;
    score: number | null;
    created_at: string;
  }[];
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((response) => {
        if (response.status === 401) {
          window.location.assign("/login");
          return null;
        }
        return response.json();
      })
      .then((payload) => {
        if (payload) setData(payload as DashboardData);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
              Dashboard
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Your Shortlist AI workspace
            </h1>
          </div>
          <p className="text-lg leading-8 text-zinc-300">
            Revisit previous resumes, restore paid access, and keep your career
            profile improvements in one place.
          </p>
        </div>

        {isLoading ? (
          <div className="mt-12 rounded-2xl border border-white/12 bg-white/[0.07] p-8 text-center shadow-2xl shadow-violet-950/25 backdrop-blur-2xl">
            <Loader2 className="mx-auto h-7 w-7 animate-spin text-sky-200" />
            <p className="mt-4 text-sm text-zinc-400">
              Loading your workspace...
            </p>
          </div>
        ) : data ? (
          <>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <StatCard
                icon={ShieldCheck}
                label="Current plan"
                value={data.plan.toUpperCase()}
              />
              <StatCard
                icon={FileText}
                label="Uploaded resumes"
                value={String(data.resumes.length)}
              />
              <StatCard
                icon={MailCheck}
                label="Cover letters"
                value={String(data.coverLetters.length)}
              />
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <section className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-semibold text-white">
                    Resume history
                  </h2>
                  <Link
                    href="/upload"
                    className="inline-flex h-10 items-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-4 text-sm font-semibold text-white"
                  >
                    New resume
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-5 space-y-3">
                  {data.resumes.length ? (
                    data.resumes.map((resume) => (
                      <div
                        key={resume.id}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-4"
                      >
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                          <div>
                            <p className="font-semibold text-white">
                              {resume.target_role || "Resume"}
                            </p>
                            <p className="mt-1 text-sm text-zinc-500">
                              {new Date(resume.created_at).toLocaleDateString()}{" "}
                              {resume.template
                                ? `• ${resumeTemplateName(resume.template)}`
                                : ""}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-sky-100">
                            {resume.score ? `${resume.score}/100` : "Saved"}
                          </span>
                        </div>
                        {resume.improved_resume ? (
                          <div className="mt-4">
                            <DownloadButtons
                              title={resume.improved_resume.fullName}
                              filenameBase={`${resume.improved_resume.fullName}-resume`}
                              sections={resumeSections(resume.improved_resume)}
                            />
                          </div>
                        ) : null}
                      </div>
                    ))
                  ) : (
                    <p className="rounded-xl border border-white/10 bg-white/[0.05] p-4 text-sm text-zinc-400">
                      No saved resumes yet. Upload one to start building history.
                    </p>
                  )}
                </div>
              </section>

              <section className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl">
                <h2 className="text-2xl font-semibold text-white">
                  Account details
                </h2>
                <div className="mt-5 space-y-3 text-sm leading-6 text-zinc-300">
                  <p>Email: {data.user.email}</p>
                  <p>Name: {data.user.full_name ?? "Google account"}</p>
                  <p>Access: {data.plan}</p>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-white">
                  Cover letters
                </h3>
                <div className="mt-4 space-y-3">
                  {data.coverLetters.length ? (
                    data.coverLetters.map((letter) => (
                      <div
                        key={letter.id}
                        className="rounded-lg border border-white/10 bg-white/[0.05] p-3 text-sm text-zinc-300"
                      >
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                          <p>
                            {letter.target_role || "Cover letter"}
                            {letter.company_name ? ` at ${letter.company_name}` : ""}
                          </p>
                          <span className="text-zinc-500">
                            {new Date(letter.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        {letter.generated_content ? (
                          <div className="mt-3">
                            <DownloadButtons
                              title="Shortlist AI Cover Letter"
                              filenameBase="shortlist-ai-cover-letter"
                              sections={[
                                {
                                  heading: "Cover Letter",
                                  lines: letter.generated_content
                                    .split("\n")
                                    .filter(Boolean),
                                },
                              ]}
                            />
                          </div>
                        ) : null}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-zinc-500">
                      No saved cover letters yet.
                    </p>
                  )}
                </div>
                <h3 className="mt-8 text-lg font-semibold text-white">
                  LinkedIn optimizations
                </h3>
                <div className="mt-4 space-y-3">
                  {data.linkedinOptimizations?.length ? (
                    data.linkedinOptimizations.map((item) => (
                      <p
                        key={item.id}
                        className="rounded-lg border border-white/10 bg-white/[0.05] p-3 text-sm text-zinc-300"
                      >
                        {item.target_role || "LinkedIn profile"} •{" "}
                        {item.score ? `${item.score}/100` : "Saved"} •{" "}
                        {new Date(item.created_at).toLocaleDateString()}
                      </p>
                    ))
                  ) : (
                    <p className="text-sm text-zinc-500">
                      No saved LinkedIn optimizations yet.
                    </p>
                  )}
                </div>
              </section>
            </div>
          </>
        ) : null}
      </section>
    </main>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 shadow-2xl shadow-black/20 backdrop-blur-2xl">
      <Icon className="h-6 w-6 text-sky-300" />
      <p className="mt-5 text-sm text-zinc-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}
