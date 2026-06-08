import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { phoneHref, siteConfig } from "@/lib/site";

type CallButtonProps = {
  className?: string;
  variant?: "dark" | "light" | "outline";
};

const variants = {
  dark: "bg-stone-950 text-white hover:bg-red-800",
  light: "bg-white text-stone-950 hover:bg-stone-100",
  outline: "border border-stone-300 text-stone-950 hover:border-red-700 hover:text-red-800"
};

export function CallButton({ className = "", variant = "dark" }: CallButtonProps) {
  return (
    <Link
      href={phoneHref}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`}
      aria-label={`Zadzwoń do ${siteConfig.name}: ${siteConfig.phoneDisplay}`}
    >
      <PhoneCall className="h-4 w-4" aria-hidden="true" />
      Zadzwoń: {siteConfig.phoneDisplay}
    </Link>
  );
}
