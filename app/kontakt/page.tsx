import type { Metadata } from "next";
import { MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { absoluteUrl, phoneHref, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakt telefoniczny do EXMAL Papy Termozgrzewalne. Bezpłatne oględziny i wycena dachów w Białymstoku oraz okolicach.",
  alternates: {
    canonical: absoluteUrl("/kontakt")
  }
};

export default function ContactPage() {
  return (
    <main>
      <section className="bg-stone-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-bold uppercase text-red-300">Kontakt</p>
          <h1 className="max-w-4xl break-words text-3xl font-black leading-tight sm:text-5xl">
            Zadzwoń i umów bezpłatne oględziny dachu
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-300">
            Na start wystarczy krótki opis budynku, rodzaju dachu i problemu. Telefonicznie
            ustalimy, czy potrzebne jest krycie papą, docieplenie, czy dokładniejsze sprawdzenie
            starego pokrycia.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg bg-red-700 p-8 text-white">
            <p className="text-sm font-bold uppercase text-red-100">Telefon</p>
            <a
              href={phoneHref}
              className="mt-4 inline-flex items-center gap-3 text-4xl font-black leading-tight hover:text-red-100"
            >
              <PhoneCall className="h-8 w-8" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
            <p className="mt-5 text-sm leading-6 text-red-50">
              Brak formularza i e-maila na start. Najszybsza droga do wyceny to rozmowa
              telefoniczna i oględziny dachu na miejscu.
            </p>
          </div>

          <div className="rounded-lg border border-stone-200 bg-white p-8 shadow-sm shadow-stone-950/5">
            <h2 className="text-2xl font-black text-stone-950">Obsługiwany region</h2>
            <p className="mt-4 text-sm leading-6 text-stone-700">
              Główny obszar działania to Białystok oraz najbliższe miejscowości. Przy większych
              dachach zakres dojazdu można ustalić telefonicznie.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {siteConfig.areas.map((area) => (
                <div key={area} className="flex items-center gap-3 rounded-lg bg-stone-50 p-4">
                  <MapPin className="h-5 w-5 text-red-700" aria-hidden="true" />
                  <span className="font-semibold text-stone-800">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-lg border border-stone-200 bg-white p-8">
          <h2 className="text-2xl font-black text-stone-950">Co przygotować przed telefonem?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "rodzaj budynku: dom, garaż, hala, wspólnota, firma lub budynek gospodarczy",
              "informację, czy dach już przecieka, czy chodzi o planowany remont",
              "przybliżoną powierzchnię dachu, jeśli jest znana"
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-lg bg-stone-50 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                <p className="text-sm leading-6 text-stone-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
