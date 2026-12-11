export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position kad fokus fotke nije u sredini */
  position?: string;
  /** WebP širine s Drivea (npm run sync); bez njih se koristi samo src */
  srcSet?: string;
  /** koliko je fotka široka na stranici, da preglednik odabere širinu iz srcSet */
  sizes?: string;
};

export type NavItem = {
  /** putanja zasebne stranice */
  to: string;
  label: string;
};

/** Ciljana skupina koju posjetitelj odabere; ista vrijednost ide u ?za= parametar. */
export type Audience = "djeca" | "sportasi" | "rehab";

/** "Tko sam ja?": isti blok na početnoj i stranicama usluga (rehabilitacija ima svoju inačicu). */
export type TrainerIntro = {
  bio: string;
  /** citat preko ruba fotke, dva retka */
  quote: [string, string];
  /** rečenica iznad dvije točke; drugi dio je prigušen */
  sub: [string, string];
  points: { title: string; text: string }[];
};

export type FaqItem = { q: string; a: string };

export type AudienceInfo = {
  id: Audience;
  /** zasebna stranica skupine: /usluge/{slug} */
  slug: string;
  /** naziv skupine: kartice, tabovi, filteri bloga */
  short: string;
  /** puni naziv iznad naslova stranice */
  label: string;
  /** lokativ za podnaslove: "Video o {about}" */
  about: string;
  /** veliki naslov stranice skupine, redak po retku */
  title: string[];
  /** "Naslov" iz dokumenta: rečenica ispod velikog naslova */
  lead: string;
  /** velika fotka na vrhu stranice skupine */
  photo: Photo;
  /** kartica u sekciji "Za koga je trening?" */
  card: Photo;
  /** foto traka ispod "Tko sam ja?" na početnoj */
  band: Photo;
  /** poster videa dok skupina nema svoj video */
  poster: Photo;
  pick: {
    /** tekst kartice */
    text: string;
    focus: string;
    for: string;
  };
  /** "Za 6 mjeseci od danas…": četiri ishoda */
  outcomes: { title: string; items: { title: string; text: string }[] };
  /** koraci suradnje i rečenica ispod njih */
  steps: { title: string; text: string }[];
  stepsNote: string;
  /** vlastita inačica "Tko sam ja?"; bez nje vrijedi trainer iz site.ts */
  trainer?: TrainerIntro;
  faq: FaqItem[];
  /** kratki video; null dok ga Gabrijel ne snimi */
  video: { src: string; poster: string } | null;
  newsletter: string;
};

export type Post = {
  slug: string;
  audience: Audience;
  title: string;
  excerpt: string;
  /** ISO datum objave */
  date: string;
  minutes: number;
  /** PDF se otvara u novom prozoru; null dok nije izvezen */
  pdf: string | null;
};

export type Program = {
  tag: string;
  title: string;
  text: string;
  /** null = placeholder dok klijent ne dostavi sliku */
  photo: Photo | null;
  placeholder?: string;
};

/** short: kraća oznaka za mobitel, gdje su sve četiri brojke u jednom retku */
export type Stat =
  | { kind: "text"; value: string; label: string; short?: string }
  | { kind: "count"; value: number; label: string; short?: string };

export type Review = {
  quote: string;
  author: string;
  source: string;
  /** Google recenzije: pogađa scripts/fetch-google-reviews.mjs, vidi reviewAudienceOverrides */
  audience?: Audience;
};

/** Ono što scripts/fetch-google-reviews.mjs zapisuje u google-reviews.json. */
export type GoogleReviews = {
  rating: number | null;
  count: number | null;
  url: string | null;
  reviews: Review[];
};

export type GalleryItem = Photo & {
  shape: "portrait" | "landscape";
};

export type ContactLink = {
  /** "direct" = telefon/email/adresa, "social" = profili na mrežama */
  group: "direct" | "social";
  label: string;
  value: string;
  href: string;
  external?: boolean;
};
