import Link from "next/link";

const links = [
  { href: "/privacy", label: "Privacy" },
  { href: "/trust", label: "Trust" },
  { href: "/pricing", label: "Pricing" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#050510]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-zinc-500 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <p>(c) 2026 Shortlist AI</p>
        <nav className="flex flex-wrap gap-4 lg:justify-end">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
