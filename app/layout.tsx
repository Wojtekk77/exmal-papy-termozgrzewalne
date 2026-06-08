import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { StickyCallButton } from "@/components/StickyCallButton";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "EXMAL Papy Termozgrzewalne | Dachy Białystok",
    template: "%s | EXMAL Papy Termozgrzewalne"
  },
  description: siteConfig.description,
  alternates: {
    canonical: absoluteUrl("/")
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    title: "EXMAL Papy Termozgrzewalne | Dachy Białystok",
    description: siteConfig.description,
    images: [
      {
        url: absoluteUrl(siteConfig.images.hero),
        width: 1800,
        height: 1200,
        alt: "Dekarz pracujący na dachu podczas krycia"
      }
    ]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>
        <LocalBusinessJsonLd />
        <Header />
        {children}
        <Footer />
        <StickyCallButton />
      </body>
    </html>
  );
}
