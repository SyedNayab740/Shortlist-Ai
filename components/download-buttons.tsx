"use client";

import { Download } from "lucide-react";
import { downloadDocument, type DownloadSection } from "@/lib/document-downloads";

export function DownloadButtons({
  title,
  sections,
  filenameBase,
  variant = "secondary",
}: {
  title: string;
  sections: DownloadSection[];
  filenameBase: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {(["pdf", "docx"] as const).map((format) => (
        <button
          key={format}
          type="button"
          onClick={() => downloadDocument({ title, sections, filenameBase, format })}
          className={`inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 ${
            variant === "primary"
              ? "bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 shadow-2xl shadow-violet-950/40 hover:shadow-fuchsia-500/25"
              : "border border-white/14 bg-white/8 shadow-xl shadow-black/20 hover:border-white/24 hover:bg-white/12"
          }`}
        >
          <Download className="h-4 w-4" />
          Download {format.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
