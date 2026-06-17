import type { Metadata } from "next";
import { BrandBackground } from "@/components/brand-background";
import { SiteHeader } from "@/components/site-header";
import { ResultsView } from "@/components/results-view";

export const metadata: Metadata = {
  title: "Resume Score Results",
  description:
    "Review weighted resume scoring, evidence, strengths, keyword gaps, and rewrite recommendations.",
  alternates: { canonical: "/results" },
};

export default function ResultsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-white">
      <BrandBackground />
      <SiteHeader />
      <div className="relative">
        <ResultsView />
      </div>
    </main>
  );
}
