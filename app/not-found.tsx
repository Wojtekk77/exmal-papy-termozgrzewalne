import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl rounded-lg border border-stone-200 bg-white p-8 text-center">
        <p className="text-sm font-bold uppercase text-red-700">404</p>
        <h1 className="mt-3 text-3xl font-black text-stone-950">Nie znaleziono strony</h1>
        <p className="mt-4 text-stone-700">
          Ten adres nie istnieje albo wpis został przeniesiony.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Wróć na stronę główną
        </Link>
      </div>
    </main>
  );
}
