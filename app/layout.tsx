import type { Metadata } from "next";
import { Analytics } from "@/components/analytics";
import { SiteFooter } from "@/components/site-footer";
import { appUrl } from "@/lib/supabase-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "Shortlist AI | AI Career Profile Optimization",
    template: "%s | Shortlist AI",
  },
  description:
    "Improve your resume, LinkedIn profile, and cover letters before applying. Built for Indian students and job seekers.",
  keywords: [
    "resume checker India",
    "AI resume score",
    "LinkedIn profile optimization",
    "cover letter generator",
    "career profile optimization",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Shortlist AI",
    description:
      "AI career profile optimization for resumes, LinkedIn profiles, and cover letters.",
    url: appUrl,
    siteName: "Shortlist AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shortlist AI",
    description:
      "Improve what recruiters see first: resume, LinkedIn, and cover letters.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#050510] text-white">
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
