"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  LockKeyhole,
  Loader2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { DownloadButtons } from "@/components/download-buttons";
import {
  buildRecruiterResume,
  resumeSections,
  resumeTemplateName,
  resumeTemplates,
} from "@/lib/resume-output";
import type {
  GeneratedResume,
  ResumeAnalysis,
  ResumeSuggestion,
  ResumeTemplate,
} from "@/lib/types";

const sampleAnalysis: ResumeAnalysis = {
  id: "sample",
  fileName: "Sample resume",
  targetRole: "Product Manager",
  score: 72,
  summary:
    "Your resume has a strong foundation, but clearer achievements and better role-focused wording could improve interview chances.",
  categories: [
    {
      label: "ATS Readiness",
      score: 68,
      weight: 24,
      detail: "Core sections are partly present.",
      evidence: ["Missing projects", "Resume is readable", "Needs stronger structure"],
      status: "critical",
    },
    {
      label: "Impact",
      score: 61,
      weight: 30,
      detail: "Most bullets describe tasks instead of outcomes.",
      evidence: ["Few numbers found", "Weak proof", "Needs business impact"],
      status: "critical",
    },
    {
      label: "Job Match",
      score: 66,
      weight: 24,
      detail: "Product Manager keywords are underused.",
      evidence: ["Missing roadmap", "Missing prioritization", "Missing metrics"],
      status: "critical",
    },
    {
      label: "Clarity",
      score: 82,
      weight: 12,
      detail: "Writing is understandable but not persuasive enough.",
      evidence: ["Readable length", "Some vague phrases", "Needs tighter summary"],
      status: "needs-work",
    },
    {
      label: "Ownership",
      score: 63,
      weight: 10,
      detail: "The resume needs stronger ownership language.",
      evidence: ["Few action verbs", "Limited leadership signal"],
      status: "critical",
    },
  ],
  strengths: [
    "There is enough experience to build a sharper profile.",
    "The resume can improve quickly with clearer proof.",
    "The target role is specific enough to guide better wording.",
  ],
  improvements: [
    "Add measurable achievements.",
    "Add role-specific keywords.",
    "Improve summary section.",
  ],
  suggestions: [
    {
      priority: "High",
      title: "Add measurable achievements",
      why: "Recruiters need proof, not just responsibilities. Add numbers, scale, or before-and-after results.",
      action: "Rewrite your strongest bullets with measurable outcomes.",
      example:
        "Improved onboarding flow, reducing training time by 28% for 40+ new users per week.",
    },
    {
      priority: "High",
      title: "Add role-specific keywords",
      why: "Your resume should sound closer to real Product Manager job descriptions without keyword stuffing.",
      action: "Add natural terms like roadmap, metrics, prioritization, and stakeholder management.",
      example:
        "Prioritized roadmap fixes using customer feedback, adoption data, and support trends.",
    },
    {
      priority: "Medium",
      title: "Improve summary section",
      why: "The first few lines should make your role, strengths, and outcomes obvious.",
      action: "Write a 2-3 line summary focused on role, skills, and measurable impact.",
      example:
        "Product-focused graduate with project experience in user research, onboarding, and data-backed feature improvements.",
    },
  ],
  improvedSummary:
    "Product Manager candidate with project experience across onboarding, user research, and product improvements. Focused on understanding user problems, prioritizing practical fixes, and communicating impact clearly to teams and recruiters.",
  improvedBullets: [
    "Improved onboarding flow by identifying user drop-off points and proposing clearer first-use steps for new users.",
    "Prioritized product improvements using feedback, support trends, and simple activation metrics.",
    "Worked with design and engineering peers to turn user research into practical roadmap recommendations.",
  ],
  generatedResume: {
    fullName: "AARAV SHARMA",
    contact: {
      email: "aarav.sharma@email.com",
      phone: "+91 90000 00000",
      linkedin: "linkedin.com/in/aarav-sharma",
    },
    professionalSummary:
      "Product Manager candidate with project experience across onboarding, user research, and product improvements. Focused on understanding user problems, prioritizing practical fixes, and communicating impact clearly to teams and recruiters.",
    skills: [
      "Roadmap Planning",
      "User Research",
      "Metrics",
      "Prioritization",
      "Stakeholder Communication",
      "Product Documentation",
    ],
    experience: [
      {
        title: "Product Manager",
        company: "Relevant Experience",
        location: "India",
        dates: "Recent",
        bullets: [
          "Improved onboarding flow by identifying user drop-off points and proposing clearer first-use steps for new users.",
          "Prioritized product improvements using feedback, support trends, and simple activation metrics.",
          "Worked with design and engineering peers to turn user research into practical roadmap recommendations.",
        ],
      },
    ],
    projects: [
      {
        name: "Onboarding Improvement Project",
        bullets: [
          "Mapped user friction points and redesigned the first-use journey to improve clarity for new users.",
          "Created a simple prioritization framework using customer feedback, activation data, and support insights.",
        ],
      },
    ],
    education: [
      "Bachelor's Degree - University Name",
      "Relevant coursework: Product Strategy, Analytics, Communication",
    ],
    certifications: ["Product Management Foundation - Add credential if applicable"],
  },
  beforeAfter: {
    before: "Managed onboarding process",
    after: "Improved onboarding flow, reducing training time by 28%.",
  },
  careerTip:
    "Before applying, fix the top three resume issues first. Better sequencing matters more than sending more applications.",
  motivation: "Strong profiles open stronger doors.",
  keywords: ["roadmap", "metrics", "launch", "strategy", "prioritization"],
  matchedKeywords: ["launch"],
  keywordGaps: ["roadmap", "metrics", "strategy", "prioritization"],
  metrics: {
    wordCount: 420,
    bulletCount: 9,
    quantifiedBulletCount: 1,
    sectionCoverage: 60,
    actionVerbCount: 3,
    keywordMatches: 1,
    weakPhraseCount: 2,
    matchedKeywords: ["launch"],
    keywordGaps: ["roadmap", "metrics", "strategy", "prioritization"],
  },
  createdAt: new Date().toISOString(),
};

const priorityRank: Record<ResumeSuggestion["priority"], number> = {
  High: 0,
  Medium: 1,
  Low: 2,
};

const rowOrder = ["ATS Readiness", "Impact", "Job Match", "Clarity", "Ownership"];

function sortSuggestions(suggestions: ResumeSuggestion[]) {
  return [...suggestions].sort(
    (a, b) => priorityRank[a.priority] - priorityRank[b.priority],
  );
}

function scoreMessage(score: number) {
  if (score >= 85) return "Your profile is close to application-ready. Sharpen the first few bullets before applying.";
  if (score >= 70) return "Your profile has a useful base. Improve proof and job match before sending more applications.";
  if (score >= 55) return "Your profile needs clearer proof and stronger role wording before serious applications.";
  return "Your profile needs improvement before serious job applications.";
}

function planLabel(plan: string) {
  if (plan === "pro") return "Pro Plan Activated";
  if (plan === "starter") return "Starter Plan Activated";
  return "";
}

function normalizedAnalysis(analysis: ResumeAnalysis): ResumeAnalysis {
  return {
    ...sampleAnalysis,
    ...analysis,
    improvedSummary: analysis.improvedSummary ?? sampleAnalysis.improvedSummary,
    improvedBullets: analysis.improvedBullets ?? sampleAnalysis.improvedBullets,
    generatedResume: analysis.generatedResume ?? sampleAnalysis.generatedResume,
    beforeAfter: analysis.beforeAfter ?? sampleAnalysis.beforeAfter,
    careerTip: analysis.careerTip ?? sampleAnalysis.careerTip,
    motivation: analysis.motivation ?? sampleAnalysis.motivation,
  };
}

export function ResultsView() {
  const [analysis, setAnalysis] = useState<ResumeAnalysis>(sampleAnalysis);
  const [plan, setPlan] = useState<"free" | "starter" | "pro">("free");
  const [activationNotice, setActivationNotice] = useState("");
  const [isGeneratingResume, setIsGeneratingResume] = useState(false);
  const [isResumeGenerated, setIsResumeGenerated] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<ResumeTemplate>("modern-ats");
  const [finalResume, setFinalResume] = useState<GeneratedResume | null>(null);
  const [saveNotice, setSaveNotice] = useState("");

  useEffect(() => {
    queueMicrotask(() => {
      const stored = localStorage.getItem("shortlistai:lastAnalysis");
      if (stored) {
        setAnalysis(normalizedAnalysis(JSON.parse(stored) as ResumeAnalysis));
      }
      fetch("/api/auth/me")
        .then((response) => response.json())
        .then((payload: { plan?: "free" | "starter" | "pro" }) => {
          if (
            payload.plan === "starter" ||
            payload.plan === "pro" ||
            payload.plan === "free"
          ) {
            setPlan(payload.plan);
            const params = new URLSearchParams(window.location.search);
            if (
              params.get("payment") === "success" &&
              (payload.plan === "starter" || payload.plan === "pro")
            ) {
              setActivationNotice(planLabel(payload.plan));
              window.history.replaceState({}, "", "/results");
            }
          }
        })
        .catch(() => null);
    });
  }, []);

  const topFixes = useMemo(
    () => sortSuggestions(analysis.suggestions ?? []).slice(0, 3),
    [analysis.suggestions],
  );

  const scoreRows = useMemo(
    () =>
      rowOrder.map((label) => {
        const category = analysis.categories.find((item) => item.label === label);
        return {
          label,
          score: category?.score ?? 0,
        };
      }),
    [analysis.categories],
  );
  const hasPaidAccess = plan === "starter" || plan === "pro";
  const generatedResume =
    finalResume ??
    buildRecruiterResume({ analysis, template: selectedTemplate });

  function improveResume() {
    if (!hasPaidAccess) {
      window.location.assign("/pricing");
      return;
    }

    setIsGeneratingResume(true);
    setIsResumeGenerated(false);
    setSaveNotice("");
    window.setTimeout(() => {
      const rebuiltResume = buildRecruiterResume({
        analysis,
        template: selectedTemplate,
      });
      setFinalResume(rebuiltResume);
      setIsGeneratingResume(false);
      setIsResumeGenerated(true);
      fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          original_resume: analysis.fileName,
          improved_resume: rebuiltResume,
          score: analysis.score,
          target_role: analysis.targetRole,
          template: selectedTemplate,
        }),
      })
        .then((response) => {
          if (response.ok) setSaveNotice("Saved to your dashboard.");
        })
        .catch(() => null);
      document
        .getElementById("improved-resume")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 1800);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:px-10 lg:py-16">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <section className="relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.075] p-6 shadow-2xl shadow-violet-950/25 backdrop-blur-2xl sm:p-8">
          <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="absolute -bottom-20 right-6 h-56 w-56 rounded-full bg-sky-400/18 blur-3xl" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
              Resume Score
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">
              {analysis.score}/100
            </h1>
            <p className="mt-3 text-lg font-medium text-sky-100">
              Interview Readiness
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
              {analysis.summary || scoreMessage(analysis.score)}
            </p>

            <div className="relative mx-auto mt-8 grid aspect-square max-h-72 place-items-center sm:mx-0">
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-fuchsia-400/35 via-violet-400/20 to-sky-300/35 blur-2xl animate-shortlist-pulse" />
              <div className="relative grid h-full w-full place-items-center rounded-full bg-gradient-to-br from-fuchsia-300 via-violet-400 to-sky-300 p-[2px] shadow-[0_0_90px_rgba(125,92,255,0.38)]">
                <div className="grid h-full w-full place-items-center rounded-full border border-white/12 bg-[#080b18]/90 backdrop-blur-2xl">
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-fuchsia-200 to-sky-200 bg-clip-text text-7xl font-semibold text-transparent sm:text-8xl">
                      {analysis.score}
                    </div>
                    <p className="mt-2 text-sm font-medium text-sky-100">
                      out of 100
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={improveResume}
                disabled={isGeneratingResume}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-5 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:shadow-fuchsia-500/25"
              >
                {isGeneratingResume ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating recruiter-ready resume
                  </>
                ) : (
                  <>
                    Improve My Resume
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
              <Link
                href="/upload"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/14 bg-white/8 px-5 text-sm font-semibold text-white shadow-xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/12"
              >
                <RotateCcw className="h-4 w-4" />
                Check Another Resume
              </Link>
            </div>
            <div className="mt-6 rounded-xl border border-white/12 bg-white/[0.05] p-4">
              <p className="text-sm font-semibold text-white">
                Choose resume template
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {resumeTemplates.map((template) => (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`rounded-lg border p-3 text-left transition hover:-translate-y-0.5 ${
                      selectedTemplate === template.id
                        ? "border-sky-200/50 bg-sky-300/12 shadow-lg shadow-sky-950/20"
                        : "border-white/10 bg-white/[0.045] hover:border-white/22 hover:bg-white/[0.07]"
                    }`}
                  >
                    <span className="text-sm font-semibold text-white">
                      {template.name}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-zinc-400">
                      {template.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            {activationNotice ? (
              <p className="mt-4 rounded-lg border border-sky-200/18 bg-sky-300/8 p-3 text-sm font-semibold text-sky-100">
                {activationNotice}
              </p>
            ) : null}
          </div>
        </section>

        <section className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-zinc-400">{analysis.fileName}</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Score Summary
              </h2>
            </div>
            <span className="rounded-md border border-white/10 bg-white/8 px-3 py-2 text-xs font-semibold text-sky-100">
              {analysis.targetRole}
            </span>
          </div>

          <div className="mt-8 space-y-5">
            {scoreRows.map((row) => (
              <div key={row.label}>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-zinc-200">
                    {row.label}
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {row.score}%
                  </span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-white/8">
                  <div
                    className="h-2.5 rounded-full bg-gradient-to-r from-fuchsia-300 via-violet-300 to-sky-300"
                    style={{ width: `${row.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-sky-200/16 bg-sky-300/8 p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-sky-200" />
              <p className="text-sm leading-6 text-sky-50">
                Do not stop at the score. Fix the top issues, then apply with a
                clearer, more recruiter-ready profile.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-violet-950/25 backdrop-blur-2xl sm:p-8">
        <h2 className="flex items-center gap-2 text-2xl font-semibold text-white">
          <CheckCircle2 className="h-5 w-5 text-sky-300" />
          Top Fixes To Improve Fast
        </h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {topFixes.map((item, index) => (
            <article
              key={item.title}
              className="rounded-xl border border-white/12 bg-white/[0.06] p-5 shadow-xl shadow-black/10 backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/24 hover:bg-white/[0.09]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-md bg-gradient-to-br from-fuchsia-400/25 to-sky-300/15 text-sm font-semibold text-white ring-1 ring-white/10">
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {item.why}
              </p>
              <p className="mt-4 text-sm leading-6 text-zinc-100">
                {item.action}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-8">
          <h2 className="text-2xl font-semibold text-white">
            Before / After Improvement
          </h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.045] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Before
              </p>
              <p className="mt-3 text-base leading-7 text-zinc-300">
                {analysis.beforeAfter.before}
              </p>
            </div>
            <div className="rounded-xl border border-sky-200/18 bg-sky-300/8 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-200">
                After
              </p>
              <p className="mt-3 text-base leading-7 text-sky-50">
                {topFixes[0]?.example ?? analysis.beforeAfter.after}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-white">
            <Lightbulb className="h-5 w-5 text-fuchsia-200" />
            Your Next Best Move
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-300">
            {analysis.careerTip}
          </p>
          <p className="mt-6 rounded-xl border border-fuchsia-200/18 bg-fuchsia-300/8 p-4 text-lg font-semibold leading-7 text-white">
            {analysis.motivation}
          </p>
        </div>
      </section>

      {isGeneratingResume ? (
        <section className="mt-6 rounded-2xl border border-white/12 bg-white/[0.07] p-8 text-center shadow-2xl shadow-violet-950/25 backdrop-blur-2xl">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-sky-200" />
          <h2 className="mt-5 text-2xl font-semibold text-white">
            Generating your recruiter-ready resume...
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-400">
            Rebuilding structure, strengthening action verbs, improving role
            keywords, and formatting the final resume for applications.
          </p>
        </section>
      ) : null}

      {isResumeGenerated ? (
        <section
          id="improved-resume"
          className="mt-6 rounded-2xl border border-white/12 bg-white/[0.07] p-5 shadow-2xl shadow-violet-950/25 backdrop-blur-2xl sm:p-8"
        >
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
              Your Improved Resume
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              Your Improved Resume
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Optimized for recruiters and ATS screening.
            </p>
          </div>

          <ResumePreview resume={generatedResume} />

          <div className="mt-8 rounded-2xl border border-sky-200/18 bg-sky-300/8 p-5 text-center">
            <p className="text-base font-semibold text-sky-50">
              Your recruiter-ready resume is generated.
            </p>
            {saveNotice ? (
              <p className="mt-2 text-sm text-sky-100">{saveNotice}</p>
            ) : null}
            <div className="mt-5 flex justify-center">
              <DownloadButtons
                variant="primary"
                title={generatedResume.fullName}
                filenameBase={`${generatedResume.fullName}-resume`}
                sections={resumeSections(generatedResume)}
              />
            </div>
            <p className="mt-4 text-sm text-zinc-400">
              Generated for: {analysis.targetRole} •{" "}
              {resumeTemplateName(generatedResume.template)}
            </p>
          </div>
        </section>
      ) : null}

      {!hasPaidAccess ? (
      <section className="mt-6 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.06] shadow-2xl shadow-violet-950/25">
        <div className="relative p-6 sm:p-8">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-white">
                <LockKeyhole className="h-5 w-5 text-sky-200" />
                Ready to turn this into a stronger profile?
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-300 sm:text-base">
                Upgrade for deeper resume fixes, LinkedIn profile optimization,
                and recruiter-ready cover letters.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/pricing"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-5 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:shadow-fuchsia-500/25"
              >
                See Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/upload"
                className="inline-flex h-11 items-center justify-center rounded-md border border-white/14 bg-white/8 px-5 text-sm font-semibold text-white transition hover:border-white/24 hover:bg-white/12"
              >
                Check Another Resume
              </Link>
            </div>
          </div>
        </div>
      </section>
      ) : null}
    </div>
  );
}

function ResumePreview({ resume }: { resume: GeneratedResume }) {
  return (
    <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-xl border border-white/12 bg-white text-[#111827] shadow-2xl shadow-black/30">
      <div className="p-6 sm:p-8 lg:p-10">
        <header className="border-b border-zinc-200 pb-5 text-center">
          <h3 className="text-3xl font-bold tracking-[0.12em] text-zinc-950">
            {resume.fullName}
          </h3>
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            {resume.contact.email} | {resume.contact.phone} |{" "}
            {resume.contact.linkedin}
          </p>
        </header>

        <ResumeSection title="Professional Summary">
          <p>{resume.professionalSummary}</p>
        </ResumeSection>

        <ResumeSection title="Core Skills">
          <p>{resume.skills.join(" | ")}</p>
        </ResumeSection>

        <ResumeSection title="Experience">
          {resume.experience.map((item) => (
            <div key={`${item.title}-${item.company}`}>
              <div className="flex flex-col justify-between gap-1 sm:flex-row">
                <p className="font-semibold text-zinc-950">
                  {item.title} - {item.company}
                </p>
                <p className="text-sm text-zinc-500">{item.dates}</p>
              </div>
              <p className="mt-1 text-sm text-zinc-600">{item.location}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Projects">
          {resume.projects.map((project) => (
            <div key={project.name}>
              <p className="font-semibold text-zinc-950">{project.name}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Education">
          <div className="space-y-1">
            {resume.education.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </ResumeSection>

        {resume.certifications.length ? (
          <ResumeSection title="Certifications">
            <div className="space-y-1">
              {resume.certifications.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </ResumeSection>
        ) : null}
      </div>
    </div>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6 text-sm leading-6 text-zinc-700">
      <h4 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-zinc-950">
        {title}
      </h4>
      <div className="mt-3">{children}</div>
    </section>
  );
}
