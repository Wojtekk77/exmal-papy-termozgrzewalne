import Link from "next/link";
import { Menu, PhoneCall } from "lucide-react";
import { phoneHref, siteConfig } from "@/lib/site";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/oferta", label: "Oferta" },
  { href: "/blog", label: "Blog" },
  { href: "/kontakt", label: "Kontakt" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-stone-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="EXMAL strona główna">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-stone-950 text-sm font-black text-white">
            EX
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black text-stone-950">EXMAL</span>
            <span className="block text-xs font-medium text-stone-600">Papy Termozgrzewalne</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Główna nawigacja">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-200 hover:text-stone-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={phoneHref}
          className="hidden min-h-11 items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800 sm:inline-flex"
          aria-label={`Zadzwoń: ${siteConfig.phoneDisplay}`}
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          {siteConfig.phoneDisplay}
        </a>

        <details className="relative md:hidden">
          <summary
            className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-lg border border-stone-300 text-stone-950 marker:hidden"
            aria-label="Otwórz menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </summary>
          <nav className="absolute right-0 mt-2 grid w-48 gap-1 rounded-lg border border-stone-200 bg-white p-2 shadow-xl shadow-stone-950/10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
