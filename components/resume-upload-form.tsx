"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes } from "firebase/storage";
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  FileUp,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { db, isFirebaseConfigured, storage } from "@/lib/firebase";
import { trackEvent } from "@/lib/analytics";
import type { ResumeAnalysis } from "@/lib/types";

const acceptedTypes = ".pdf,.doc,.docx,.txt";
const loadingMessages = [
  "Reading your resume...",
  "Checking recruiter clarity...",
  "Improving your resume...",
  "Generating recruiter-friendly version...",
];

const roleOptions = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Analyst",
  "Data Scientist",
  "QA Engineer",
  "DevOps Engineer",
  "UI UX Designer",
  "Product Manager",
  "Business Analyst",
  "HR",
  "Marketing",
  "Sales",
  "Customer Support",
  "BPO",
  "Teacher",
  "Accountant",
  "Operations",
  "BTech Fresher",
  "MBA Fresher",
  "MCA Fresher",
  "Graduate Trainee",
];

function scoreBucket(score: number) {
  if (score >= 85) return "85_100";
  if (score >= 70) return "70_84";
  if (score >= 55) return "55_69";
  return "0_54";
}

export function ResumeUploadForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const fileLabel = useMemo(() => {
    if (!file) return "PDF, DOCX, or TXT up to 8MB";
    return `${file.name} (${Math.max(file.size / 1024 / 1024, 0.01).toFixed(2)}MB)`;
  }, [file]);

  const filteredRoles = useMemo(() => {
    const query = targetRole.trim().toLowerCase();
    if (!query) return roleOptions;
    return roleOptions.filter((role) => role.toLowerCase().includes(query));
  }, [targetRole]);

  useEffect(() => {
    if (!isLoading) return;

    const interval = window.setInterval(() => {
      setLoadingStep((current) => (current + 1) % loadingMessages.length);
    }, 1200);

    return () => window.clearInterval(interval);
  }, [isLoading]);

  async function persistToFirebase(analysis: ResumeAnalysis) {
    if (!isFirebaseConfigured || !db) return;

    const uploadPath = `resumes/${analysis.id}/${file?.name ?? "pasted-resume.txt"}`;
    if (file && storage) {
      await uploadBytes(ref(storage, uploadPath), file);
    }

    await addDoc(collection(db, "resumeAnalyses"), {
      ...analysis,
      storagePath: file ? uploadPath : null,
      createdAt: serverTimestamp(),
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!file && !resumeText.trim()) {
      setError("Upload a resume or paste the resume text to analyze.");
      return;
    }

    if (file && file.size > 8 * 1024 * 1024) {
      setError("Use a resume under 8MB.");
      return;
    }

    setIsLoading(true);
    setLoadingStep(0);
    trackEvent("upload_started", {
      input_type: file ? "file" : "pasted_text",
      has_pasted_text: Boolean(resumeText.trim()),
    });
    trackEvent("resume_scan_started", {
      has_file: Boolean(file),
      has_pasted_text: Boolean(resumeText.trim()),
    });
    try {
      const formData = new FormData();
      if (file) formData.append("resume", file);
      formData.append("targetRole", targetRole);
      formData.append("resumeText", resumeText);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Resume check failed.");
      }

      const analysis = payload as ResumeAnalysis;
      localStorage.setItem("shortlistai:lastAnalysis", JSON.stringify(analysis));
      await persistToFirebase(analysis);
      await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          original_resume: resumeText || file?.name || "Uploaded resume",
          improved_resume: null,
          score: analysis.score,
          target_role: analysis.targetRole,
        }),
      }).catch(() => null);
      trackEvent("upload_completed", {
        input_type: file ? "file" : "pasted_text",
        score_bucket: scoreBucket(analysis.score),
      });
      trackEvent("resume_scan_completed", {
        score_bucket: scoreBucket(analysis.score),
      });
      router.push("/results");
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong while checking the resume.",
      );
    } finally {
      setIsLoading(false);
      setLoadingStep(0);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 shadow-2xl shadow-violet-950/25 backdrop-blur-2xl sm:p-6"
    >
      <div>
        <label className="text-sm font-medium text-white" htmlFor="targetRole">
          Target role
        </label>
        <div className="relative mt-2">
          <input
            id="targetRole"
            value={targetRole}
            onFocus={() => setIsRoleOpen(true)}
            onBlur={() => window.setTimeout(() => setIsRoleOpen(false), 120)}
            onChange={(event) => {
              setTargetRole(event.target.value);
              setIsRoleOpen(true);
            }}
            className="h-12 w-full rounded-md border border-white/12 bg-white/[0.06] px-4 pr-11 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-sky-300/70 focus:bg-white/[0.09]"
            placeholder="Search target role"
            autoComplete="off"
            role="combobox"
            aria-expanded={isRoleOpen}
            aria-controls="role-options"
          />
          <button
            type="button"
            onClick={() => setIsRoleOpen((current) => !current)}
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-zinc-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Show role options"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
          {isRoleOpen ? (
            <div
              id="role-options"
              className="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-white/12 bg-[#0b1022]/95 p-1 shadow-2xl shadow-black/40 backdrop-blur-2xl"
            >
              {filteredRoles.length ? (
                filteredRoles.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      setTargetRole(role);
                      setIsRoleOpen(false);
                    }}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm text-zinc-200 transition hover:bg-white/10 hover:text-white"
                  >
                    {role}
                  </button>
                ))
              ) : (
                <p className="px-3 py-2 text-sm text-zinc-400">
                  No role found. Keep typing your target role.
                </p>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <label
        htmlFor="resume"
        className="mt-5 flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/18 bg-white/[0.055] px-5 py-8 text-center shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:border-sky-300/70 hover:bg-sky-300/8"
      >
        <span className="grid h-14 w-14 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-400/25 to-sky-300/15 text-sky-100 ring-1 ring-white/12">
          <FileUp className="h-7 w-7" />
        </span>
        <span className="mt-4 text-base font-semibold text-white">
          Upload Resume
        </span>
        <span className="mt-2 text-sm text-zinc-400">{fileLabel}</span>
        <input
          id="resume"
          type="file"
          accept={acceptedTypes}
          onChange={(event) => {
            const selectedFile = event.target.files?.[0] ?? null;
            setFile(selectedFile);
            if (selectedFile) {
              trackEvent("upload_file_selected", {
                input_type: "file",
                file_type: selectedFile.name.split(".").pop()?.toLowerCase(),
              });
            }
          }}
          className="sr-only"
        />
      </label>

      <div className="mt-5">
        <label className="text-sm font-medium text-white" htmlFor="resumeText">
          Resume text
        </label>
        <textarea
          id="resumeText"
          value={resumeText}
          onChange={(event) => setResumeText(event.target.value)}
          className="mt-2 min-h-36 w-full resize-y rounded-md border border-white/12 bg-white/[0.06] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-500 focus:border-sky-300/70 focus:bg-white/[0.09]"
          placeholder="Optional: paste resume text here for a more detailed score."
        />
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-lg border border-sky-300/16 bg-sky-300/8 p-3 text-sm leading-6 text-sky-100">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        Your resume stays private and secure.
      </div>

      {error ? (
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-red-300/20 bg-red-400/10 p-3 text-sm leading-6 text-red-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 px-5 text-sm font-semibold text-white shadow-2xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:shadow-fuchsia-500/25 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="min-w-0 truncate">{loadingMessages[loadingStep]}</span>
          </>
        ) : (
          <>
            Upload Resume
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
