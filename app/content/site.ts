import googleJson from "./google-reviews.json";
import { galleryPhotos, photos } from "./photos";
import type {
  Audience,
  ContactLink,
  GalleryItem,
  GoogleReviews,
  NavItem,
  Program,
  Review,
  Stat,
  TrainerIntro,
} from "./types";

export const siteName = "Performance Conditioning";

// Glavna navigacija: svaka stavka je zasebna stranica. Kontakt je u headeru
// gumb "Javi se", a u mobilnom izborniku zadnja stavka.
export const nav: NavItem[] = [
  { to: "/", label: "Početna" },
  { to: "/usluge", label: "Usluge" },
  { to: "/programi", label: "Programi" },
  { to: "/o-meni", label: "O meni" },
  { to: "/recenzije", label: "Recenzije" },
  { to: "/blog", label: "Blog" },
  { to: "/galerija", label: "Galerija" },
];

export const contactNav: NavItem = { to: "/kontakt", label: "Kontakt" };

// Naslov i opis iz Gabrijelovog dokumenta (bez podnaslova).
export const hero = {
  // redak po retku; drugi blok uvučen udesno
  title: [
    ["Poboljšaj svoje", "sportske performanse"],
    ["i ostvari svoj", "puni potencijal."],
  ],
  lead: "Rad s djecom sportašima, sportašima i rehabilitacija ozljeda.",
  cta: "Dogovori prvi razgovor",
  secondary: "Za koga je trening",
};

export const startHere = {
  title: ["Za koga je", "trening?"],
};

export const stats: Stat[] = [
  { kind: "text", value: "Magistar", label: "kineziologije" },
  { kind: "count", value: 100, label: "sportaša i ambicioznih rekreativaca", short: "sportaša" },
  { kind: "count", value: 5, label: "godina iskustva", short: "godina" },
  { kind: "count", value: 3000, label: "odrađenih treninga", short: "treninga" },
];

export const programsTitle = ["Uživo", "ili", "online."];

export const programs: Program[] = [
  {
    tag: "Teretana · teren",
    title: "Osobni trening",
    text: "Individualni trening za sportaše, djecu sportaše i rehabilitaciju ozljeda, uživo u teretani ili na terenu.",
    photo: photos.programGym,
  },
  {
    tag: "Online",
    title: "Online suradnja",
    text: "Online trening za sportaše, djecu sportaše i rehabilitaciju ozljeda — gradimo sustav koji mijenja vašu sportsku karijeru, poboljšava performanse i smanjuje ozljede.",
    photo: photos.programOnline,
  },
];

// "Tko sam ja?" iz Gabrijelovog dokumenta: početna, /o-meni i stranice skupina
// (rehabilitacija ima svoju inačicu u audiences.ts).
export const trainer: TrainerIntro = {
  bio: "Magistar kineziologije, usmjeren na kondicijsku pripremu i razvoj sportskih sposobnosti. U svom radu povezujem znanstvene informacije, praktično iskustvo i individualni pristup kako bih svakom sportašu omogućio kvalitetan i dugoročan napredak.",
  quote: ["Struktura iz znanosti,", "rezultati na terenu."],
  sub: "Znanstveno utemeljene informacije uz praktičan pristup.",
  points: [
    {
      title: "Jednostavan pristup treningu",
      text: "Iz iskustva znam da kvalitetan trening ne mora biti kompliciran. Svaka vježba i metoda moraju imati jasnu svrhu i cilj, a naglasak je uvijek na razumijevanju i primjeni osnovnih principa treninga, bez nepotrebnog kompliciranja.",
    },
    {
      title: "Strukturiran plan i program rada",
      text: "Kvalitetan napredak zahtijeva dobro strukturiran plan i program rada. Trening planiram prema jasno definiranim ciljevima, uz postupnu progresiju opterećenja, praćenje rezultata i prilagodbu programa na temelju informacija koje dobivam od sportaša.",
    },
  ],
};

// Ručno odabrane recenzije. Svježe s Googlea (scripts/fetch-google-reviews.mjs)
// idu ispred njih; ista osoba se ne prikazuje dvaput.
const pinnedReviews: Review[] = [
  {
    quote: "Radim kod Gabija vec par mjeseci i top je, od kad sam krenuo s njim poboljsala mi se snaga, eksplozivnost, kondicija…",
    author: "Petar S.",
    source: "Google recenzija",
    audience: "sportasi",
  },
  {
    quote: "Kondicijska priprema kod trenera Gabrijela je na vrhunskoj razini. Treninzi su stručno vođeni, dobro strukturirani i prilagođeni individualnim potrebama…",
    author: "Josip Z.",
    source: "Google recenzija",
    audience: "sportasi",
  },
  {
    quote: "Gabrijel je trener koji je vrlo posvecen poslu koji radi, komunikacija je na top nivou te je individualan pristup takoder odlican.",
    author: "Luka M.",
    source: "Google recenzija",
    audience: "sportasi",
  },
];

// Skripta Google recenzije svrstava po ključnim riječima ("sin", "ozljeda"…).
// Kad pogodi krivo, ovdje se ispravlja po autoru, npr. "Ana K.": "rehab".
const reviewAudienceOverrides: Record<string, Audience> = {};

const google = googleJson as GoogleReviews;

export const reviews: Review[] = [...google.reviews, ...pinnedReviews]
  .filter((r, i, all) => all.findIndex((o) => o.author === r.author) === i)
  .map((r) => ({
    ...r,
    audience: reviewAudienceOverrides[r.author] ?? r.audience ?? "sportasi",
  }));

export const reviewScore = {
  rating: google.rating ?? 5,
  count: google.count,
  url: google.url,
};

export const gallery: GalleryItem[] = galleryPhotos.map(({ landscape, ...photo }) => ({
  ...photo,
  shape: landscape ? "landscape" : "portrait",
}));

export const contactHead = {
  title: [
    ["Pošaljite", "mi poruku"],
    ["već", "danas."],
  ],
  intro: "Ostavi kontakt i javit ću ti se da dogovorimo prvi trening.",
  submit: "Dogovori trening",
  // forma za sad otvara WhatsApp s porukom; TODO: pravo slanje (Cloudflare Worker + email)
  sent: "Hvala! Otvorio se WhatsApp s tvojom porukom — samo je pošalji.",
};

export const contact = {
  whatsapp: "https://wa.me/385992994492",
  links: [
    { group: "direct", label: "Telefon", value: "+385 99 299 4492", href: "tel:+385992994492" },
    {
      group: "direct",
      label: "Email",
      value: "performanceconditioninghr@gmail.com",
      href: "mailto:performanceconditioninghr@gmail.com",
    },
    {
      group: "direct",
      label: "Adresa",
      value: "Kuzminečka 10A, Vrbani, Zagreb",
      href: "https://maps.google.com/?q=Kuzminečka+10A,+Vrbani,+Zagreb",
      external: true,
    },
    {
      group: "social",
      label: "Instagram",
      value: "@performanceconditioning.hr",
      href: "https://www.instagram.com/performanceconditioning.hr/",
      external: true,
    },
  ] satisfies ContactLink[],
};
