import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Layers3, PhoneCall, Ruler, ShieldCheck } from "lucide-react";
import { CallButton } from "@/components/CallButton";
import { SectionHeading } from "@/components/SectionHeading";
import { absoluteUrl, phoneHref, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Oferta krycia i docieplania dachów",
  description:
    "Krycie dachów papą termozgrzewalną, docieplanie dachów wełną mineralną i styropianem w Białymstoku oraz okolicach.",
  alternates: {
    canonical: absoluteUrl("/oferta")
  }
};

const offerItems = [
  {
    id: "papa-termozgrzewalna",
    icon: Flame,
    title: "Krycie dachów papą termozgrzewalną",
    text: "Papa termozgrzewalna jest zgrzewana palnikiem do podłoża lub warstwy podkładowej. Dzięki temu tworzy ciągłą, szczelną membranę, która chroni dach przed wodą.",
    bullets: [
      "dachy płaskie i o małym spadku",
      "garaże, hale, wspólnoty i budynki gospodarcze",
      "nowe krycie albo odtworzenie starego pokrycia",
      "dopasowanie papy do podłoża i sposobu użytkowania dachu"
    ]
  },
  {
    id: "docieplenie",
    icon: Layers3,
    title: "Docieplanie dachów w technologii pap termozgrzewalnych",
    text: "Docieplenie ogranicza ucieczkę ciepła przez dach. Na warstwie izolacji układa się system, który pozwala później wykonać szczelne pokrycie papą.",
    bullets: [
      "wełna mineralna, gdy ważna jest odporność ogniowa i akustyka",
      "styropian dachowy, gdy potrzebna jest lekka izolacja termiczna",
      "dobór grubości izolacji po oględzinach",
      "omówienie spadków, odpływów i obróbek przed wyceną"
    ]
  },
  {
    id: "diagnostyka",
    icon: Ruler,
    title: "Oględziny, pomiar i dobór zakresu prac",
    text: "Przed wyceną sprawdzamy, czy stara papa trzyma się podłoża, gdzie pojawiają się przecieki, jak wygląda odwodnienie i czy dach wymaga dodatkowego docieplenia.",
    bullets: [
      "bezpłatne oględziny i wycena",
      "wyjaśnienie technicznych pojęć prostym językiem",
      "brak obietnic ceny bez obejrzenia dachu",
      "realizacja w Białymstoku i okolicznych miejscowościach"
    ]
  }
];

const faq = [
  {
    question: "Czy papa termozgrzewalna nadaje się na każdy dach?",
    answer:
      "Najczęściej stosuje się ją na dachach płaskich i dachach o małym spadku. Przy oględzinach trzeba sprawdzić podłoże, odwodnienie i miejsca przy kominach, attykach oraz przejściach instalacyjnych."
  },
  {
    question: "Co oznacza zgrzewanie papy?",
    answer:
      "Zgrzewanie polega na podgrzaniu spodniej warstwy papy i połączeniu jej z podłożem lub poprzednią warstwą. Dobrze wykonany zakład ogranicza ryzyko przecieków."
  },
  {
    question: "Wełna mineralna czy styropian na dach?",
    answer:
      "To zależy od budynku, obciążeń, wymagań przeciwpożarowych i oczekiwanej izolacyjności. Wełna jest odporna ogniowo i dobrze tłumi dźwięk, a styropian jest lekki i często korzystny przy docieplaniu dachów płaskich."
  },
  {
    question: "Czy prace można wykonać poza latem?",
    answer:
      "Tak, prace są możliwe przez cały sezon, jeśli pozwalają na to warunki pogodowe i stan dachu. Kluczowe jest suche podłoże oraz bezpieczne warunki pracy."
  }
];

export default function OfferPage() {
  return (
    <main>
      <section className="bg-stone-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-bold uppercase text-red-300">Oferta</p>
          <h1 className="max-w-4xl break-words text-3xl font-black leading-tight sm:text-5xl">
            Krycie dachu papą Białystok, docieplenia i dachy płaskie
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-300">
            EXMAL Papy Termozgrzewalne wykonuje krycie dachów papą termozgrzewalną oraz
            docieplanie dachów wełną mineralną i styropianem dla domów, garaży, hal, wspólnot,
            firm i budynków gospodarczych.
          </p>
          <div className="mt-8">
            <CallButton variant="light" />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6">
          {offerItems.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                id={item.id}
                className="scroll-mt-24 rounded-lg border border-stone-200 bg-white p-6 shadow-sm shadow-stone-950/5 lg:p-8"
              >
                <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                  <div>
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-red-700 text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-2xl font-black text-stone-950">{item.title}</h2>
                    <p className="mt-4 text-base leading-7 text-stone-700">{item.text}</p>
                  </div>
                  <ul className="grid gap-3">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 rounded-lg bg-stone-50 p-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                        <span className="text-sm leading-6 text-stone-700">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Zakres"
            title="Dla jakich budynków pracujemy"
            description="Przy dachach z papy ważny jest typ budynku, sposób użytkowania i stan starego pokrycia. Dlatego ten sam materiał może wymagać innego układu warstw w domu, hali albo budynku wspólnoty."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["domy", "garaże", "hale", "wspólnoty", "firmy", "budynki gospodarcze"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-stone-200 p-4">
                <ShieldCheck className="h-5 w-5 text-red-700" aria-hidden="true" />
                <span className="font-semibold text-stone-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Najczęstsze pytania przed wyceną"
            description="Krótko wyjaśniamy pojęcia, które często pojawiają się przy rozmowie o papie termozgrzewalnej i dociepleniu dachu."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {faq.map((item) => (
              <details key={item.question} className="rounded-lg border border-stone-200 bg-white p-5">
                <summary className="cursor-pointer list-none text-lg font-black text-stone-950">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-stone-700">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 rounded-lg bg-stone-950 p-8 text-white md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-3xl font-black">Umów bezpłatne oględziny dachu</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-300">
              Zadzwoń, jeśli interesuje Cię papa termozgrzewalna Białystok, docieplanie dachu
              albo sprawdzenie starego pokrycia przed remontem.
            </p>
          </div>
          <a
            href={phoneHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-red-700 px-5 py-3 text-sm font-black text-white transition hover:bg-red-800"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
        </div>
      </section>
    </main>
  );
}
