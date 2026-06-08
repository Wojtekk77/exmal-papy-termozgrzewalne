import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { phoneHref, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-xl font-black">{siteConfig.name}</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-stone-300">
            Krycie dachów papą termozgrzewalną i docieplanie dachów w Białymstoku oraz
            okolicach. Prosta rozmowa, oględziny na miejscu i jasne omówienie zakresu prac.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-100">Oferta</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-300">
            <li>
              <Link href="/oferta#papa-termozgrzewalna" className="hover:text-white">
                Krycie papą termozgrzewalną
              </Link>
            </li>
            <li>
              <Link href="/oferta#docieplenie" className="hover:text-white">
                Docieplanie dachów
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white">
                Poradnik dachowy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-100">Kontakt</p>
          <a
            href={phoneHref}
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <p className="mt-3 text-xs leading-5 text-stone-400">
            Bezpłatne oględziny i wycena w Białymstoku oraz wybranych miejscowościach w okolicy.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-stone-400">
        © {new Date().getFullYear()} {siteConfig.name}. Strona informacyjna.
      </div>
    </footer>
  );
}
