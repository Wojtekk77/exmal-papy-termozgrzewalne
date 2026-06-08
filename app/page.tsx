import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Hammer,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Snowflake,
  ThermometerSun
} from "lucide-react";
import { CallButton } from "@/components/CallButton";
import { PostCard } from "@/components/PostCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getAllPosts } from "@/lib/posts";
import { phoneHref, siteConfig } from "@/lib/site";

const proofPoints = [
  { value: "30 lat", label: "doświadczenia przy dachach" },
  { value: "0 zł", label: "za oględziny i wycenę" },
  { value: "Cały sezon", label: "lato - zima" },
  { value: "Białystok", label: "oraz najbliższe okolice" }
];

const services = [
  {
    icon: Flame,
    title: "Krycie dachów papą termozgrzewalną",
    text: "Papa termozgrzewalna tworzy szczelną warstwę hydroizolacji. To rozwiązanie często wybierane na dachy płaskie, garaże, hale i budynki gospodarcze."
  },
  {
    icon: Snowflake,
    title: "Docieplanie dachów wełną mineralną",
    text: "Wełna mineralna pomaga ograniczyć straty ciepła i poprawia izolację akustyczną. Sprawdza się tam, gdzie ważna jest odporność ogniowa i stabilność warstwy."
  },
  {
    icon: ThermometerSun,
    title: "Docieplanie dachów styropianem",
    text: "Styropian dachowy to lekka izolacja termiczna. Dobieramy grubość i układ warstw do stanu dachu, spadków oraz planowanego pokrycia papą."
  },
  {
    icon: Building2,
    title: "Dachy płaskie dla domów, firm i wspólnot",
    text: "Obsługujemy domy, garaże, hale, wspólnoty, firmy i budynki gospodarcze w Białymstoku oraz miejscowościach w okolicy."
  }
];

const process = [
  "Rozmowa telefoniczna i wstępne określenie problemu",
  "Bezpłatne oględziny dachu na miejscu",
  "Dobór układu warstw: papa, podłoże, izolacja i obróbki",
  "Wycena oraz omówienie terminu prac"
];

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <main>
      <section className="relative min-h-[76svh] overflow-hidden bg-stone-950">
        <Image
          src={siteConfig.images.hero}
          alt="Dekarz pracujący na dachu podczas krycia"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-stone-950/70" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-[22rem] pt-8 text-white sm:max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm font-semibold">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              30 lat doświadczenia, Białystok i okolice
            </p>
            <h1 className="max-w-4xl break-words text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Krycie papą termozgrzewalną w Białymstoku
            </h1>
            <p className="mt-6 max-w-[22rem] break-words text-base leading-7 text-stone-100 sm:max-w-3xl sm:text-xl sm:leading-8">
              EXMAL Papy Termozgrzewalne to 30 lat doświadczenia w kryciu dachów,
              dociepleniach i zabezpieczaniu dachów płaskich dla domów, garaży, hal,
              wspólnot, firm i budynków gospodarczych.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton variant="light" />
              <Link
                href="/oferta"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Zobacz ofertę
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-px bg-stone-200 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {proofPoints.map((point) => (
            <div key={point.value} className="bg-white px-4 py-6">
              <p className="text-2xl font-black text-stone-950">{point.value}</p>
              <p className="mt-1 text-sm leading-6 text-stone-600">{point.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Oferta"
            title="Dach ma być szczelny, docieplony i wykonany bez zgadywania"
            description="Przy papie termozgrzewalnej liczy się przygotowanie podłoża, właściwe zakłady, wygrzanie materiału i dopracowanie miejsc newralgicznych: kominów, attyk, odpływów oraz obróbek."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm shadow-stone-950/5"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-red-700 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-black text-stone-950">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-700">{service.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-stone-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative min-h-[360px] overflow-hidden rounded-lg">
            <Image
              src={siteConfig.images.flatRoof}
              alt="Płaski dach budynku widziany z góry"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-3 text-sm font-bold uppercase text-red-400">Lokalnie</p>
            <h2 className="text-3xl font-black sm:text-4xl">
              Papa termozgrzewalna Białystok i okolice
            </h2>
            <p className="mt-5 text-base leading-7 text-stone-300 sm:text-lg">
              Działamy w Białymstoku oraz miejscowościach w okolicy. Przyjeżdżamy obejrzeć dach,
              sprawdzić spadki, stan starego pokrycia i miejsca przecieków. Dopiero wtedy można
              rozsądnie ocenić, czy wystarczy nowe krycie, czy potrzebne jest także docieplanie
              dachu.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteConfig.areas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-stone-100"
                >
                  <MapPin className="h-3.5 w-3.5 text-red-300" aria-hidden="true" />
                  {area}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <CallButton variant="light" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Jak pracujemy"
              title="Najpierw oględziny, potem jasna wycena"
              description="Nie obiecujemy ceny bez obejrzenia dachu. Stan podłoża, zawilgocenie, izolacja, odpływy i obróbki mają bezpośredni wpływ na zakres prac."
            />
            <ol className="mt-8 grid gap-4">
              {process.map((step, index) => (
                <li key={step} className="flex gap-4 rounded-lg border border-stone-200 bg-white p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-stone-950 text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-sm font-medium leading-6 text-stone-700">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-lg">
            <Image
              src={siteConfig.images.workers}
              alt="Dekarze montujący pokrycie dachowe na budynku"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Poradnik"
            title="Proste odpowiedzi na pytania o dach z papy"
            description="Blog jest przygotowany pod klientów z Białegostoku i okolic, którzy chcą zrozumieć zakres prac przed rozmową z wykonawcą."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:border-red-700 hover:text-red-800"
            >
              Zobacz wszystkie wpisy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-lg bg-red-700 p-8 text-white md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase text-red-100">Bezpłatna wycena</p>
            <h2 className="mt-3 text-3xl font-black">Zadzwoń i umów oględziny dachu</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-red-50">
              Opisz krótko budynek, rodzaj dachu i problem. Ustalimy, czy chodzi o krycie papą,
              docieplenie dachu, czy pełne odtworzenie warstw.
            </p>
          </div>
          <a
            href={phoneHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-black text-red-800 transition hover:bg-stone-100"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
        </div>
      </section>
    </main>
  );
}
