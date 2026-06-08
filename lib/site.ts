export const siteConfig = {
  name: "EXMAL Papy Termozgrzewalne",
  shortName: "EXMAL",
  domain: "exmal-papy-termozgrzewalne.pl",
  url: "https://exmal-papy-termozgrzewalne.pl",
  phoneRaw: "880303317",
  phoneDisplay: "880 303 317",
  description:
    "Krycie i docieplanie dachów papą termozgrzewalną w Białymstoku i okolicach. 30 lat doświadczenia, bezpłatne oględziny i wycena.",
  areas: [
    "Białystok",
    "Choroszcz",
    "Wasilków",
    "Supraśl",
    "Łapy",
    "Zabłudów",
    "Juchnowiec",
    "Michałowo"
  ],
  services: [
    "Krycie dachów papą termozgrzewalną",
    "Docieplanie dachów wełną mineralną",
    "Docieplanie dachów styropianem",
    "Dachy płaskie dla domów, garaży, hal i wspólnot"
  ],
  images: {
    hero: "/images/roof-hero.png",
    flatRoof: "/images/roof-finished.png",
    workers: "/images/roof-insulation.png"
  }
};

export const phoneHref = `tel:${siteConfig.phoneRaw}`;

export function absoluteUrl(path = "/") {
  if (path === "/") {
    return siteConfig.url;
  }

  return `${siteConfig.url}${path}`;
}
