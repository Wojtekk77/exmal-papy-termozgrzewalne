import { PhoneCall } from "lucide-react";
import { phoneHref, siteConfig } from "@/lib/site";

export function StickyCallButton() {
  return (
    <a
      href={phoneHref}
      className="fixed inset-x-3 bottom-3 z-50 flex min-h-14 items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-stone-950/25 transition hover:bg-red-800 md:hidden"
      aria-label={`Zadzwoń do ${siteConfig.name}: ${siteConfig.phoneDisplay}`}
    >
      <PhoneCall className="h-5 w-5" aria-hidden="true" />
      Zadzwoń: {siteConfig.phoneDisplay}
    </a>
  );
}
