import { siteName } from "~/content/site";

/**
 * Naslov, opis i Open Graph za jednu stranicu. Svaka ruta ima svoj naslov,
 * pa svaka stranica dobiva vlastiti <title> i opis za Google.
 */
export function pageMeta(title: string | null, description: string) {
  const full = title ? `${title} — ${siteName}` : `${siteName} — kondicijski trener, Zagreb`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "hr_HR" },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:image", content: "/images/hero-gym.jpg" },
  ];
}
