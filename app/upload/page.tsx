import type { Metadata } from "next";
import { FileCheck2, LockKeyhole, WandSparkles } from "lucide-react";
import { BrandBackground } from "@/components/brand-background";
import { SiteHeader } from "@/components/site-header";
import { ResumeUploadForm } from "@/components/resume-upload-form";

export const metadata: Metadata = {
  title: "Upload Resume",
  description:
    "Upload your resume to see what to fix before you apply.",
  alternates: { canonical: "/upload" },
};

const notes = [
  {
    icon: FileCheck2,
    title: "Recruiter-ready review",
    copy: "Checks structure, role fit, clarity, and proof of impact.",
  },
  {
    icon: WandSparkles,
    title: "Practical fixes",
    copy: "Shows the most important improvements first so you know where to start.",
  },
  {
    icon: LockKeyhole,
    title: "Private review",
    copy: "Your resume is treated as sensitive career data throughout the review.",
  },
];

export default function UploadPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <section className="relative mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:px-10 lg:py-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
            Upload Resume
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
            Upload Resume
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
            Know what to fix before you apply.
          </p>
          <div className="mt-8 grid gap-3">
            {notes.map((note) => (
              <div
                key={note.title}
                className="flex gap-4 rounded-xl border border-white/12 bg-white/[0.07] p-4 shadow-2xl shadow-black/20 backdrop-blur-2xl"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-white/8 text-sky-200">
                  <note.icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    {note.title}
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-zinc-400">
                    {note.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <ResumeUploadForm />
      </section>
    </main>
  );
}
