import Link from "next/link";
import { FileCheck2 } from "lucide-react";
import { AuthNav } from "@/components/auth-nav";

const links = [
  { href: "/", label: "Home" },
  { href: "/upload", label: "Resume" },
  { href: "/linkedin", label: "LinkedIn" },
  { href: "/cover-letter", label: "Cover Letter" },
  { href: "/pricing", label: "Pricing" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/trust", label: "Trust" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050510]/86 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-[76px] sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/20 bg-gradient-to-br from-fuchsia-300 via-violet-300 to-sky-300 text-[#050510] shadow-lg shadow-violet-950/30">
            <FileCheck2 className="h-5 w-5" />
          </span>
          <span className="text-base font-semibold text-white">
            Shortlist AI
          </span>
        </Link>
        <nav className="hidden items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] p-1 sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/8 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <AuthNav />
      </div>
      <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-3 sm:hidden">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-medium text-zinc-300"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
