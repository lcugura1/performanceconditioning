import { photos } from "./photos";
import type { AudienceInfo, Photo } from "./types";

/**
 * Foto traka na početnoj: ista fotka kao kartica (Drive: {skupina}/kartica),
 * ali preko cijele širine i s vlastitim rezom, jer niska traka pokaže tek
 * ~15 % visine uspravne fotke (lice mora ostati u kadru).
 */
const band = (photo: Photo, position: string): Photo => ({ ...photo, sizes: "100vw", position });

// Kartice "Za koga je trening?" i zasebna stranica svake skupine (/usluge/{slug}).
// Tekstovi su iz Gabrijelovog dokumenta "Projekt WEB" (prosinac 2026.), uz
// ispravljene tipfelere. Redoslijed u nizu je zadani redoslijed skupina.
// TODO: newsletter tekstove potvrditi s Gabrijelom.
export const audiences: AudienceInfo[] = [
  {
    id: "djeca",
    slug: "djeca-sportasi",
    short: "Djeca sportaši",
    label: "Djeca sportaši · 8–16 godina",
    about: "djeci sportašima",
    title: ["Djeca", "sportaši."],
    lead: "Siguran razvoj atletskih temelja, rad na eksplozivnosti, brzini i motorici prilagođen dobi sportaša.",
    photo: photos.svcDjeca,
    card: photos.cardDjeca,
    band: band(photos.cardDjeca, "center 11%"),
    poster: photos.videoDjeca,
    pick: {
      text: "Razvoj eksplozivnosti, brzine i motorike kroz kondicijski trening prilagođen dobi djeteta.",
      focus: "Stvaranje djece sportaša i poboljšanje njihovih motoričkih i koordinacijskih sposobnosti.",
      for: "Za djecu od 8 do 16 godina koja se bave sportom i žele dodatno poboljšati svoje motoričke sposobnosti i koordinaciju pokreta.",
    },
    outcomes: {
      title: "Za 6 mjeseci od danas vaše će dijete:",
      items: [
        {
          title: "Razviti bolju motoriku",
          text: "Uz siguran i stručan pristup poboljšat ćemo motoriku i koordinaciju vašeg djeteta kroz vježbe prilagođene ciljevima i dobi.",
        },
        {
          title: "Poboljšati eksplozivnost i brzinu",
          text: "Kroz pametan trening i pristup vaše dijete doći će do boljeg startnog koraka, brže promjene smjera kretanja i veće maksimalne brzine.",
        },
        {
          title: "Ojačati svoje tijelo",
          text: "Radit ćemo na razvoju muskulature uz vježbe snage koje donose bolju posturu, otpornije tijelo i manje šanse za ozljede.",
        },
        {
          title: "Ostvariti bolje sportske rezultate",
          text: "Rad na svim navedenim sposobnostima rezultirat će boljim rezultatima u sportu.",
        },
      ],
    },
    steps: [
      {
        title: "Inicijalni razgovor",
        text: "U telefonskom razgovoru proći ćemo bitne informacije koje su mi potrebne kako bismo utvrdili mogu li vam pomoći. Ako dogovorimo suradnju, na temelju tih informacija krećemo u izradu plana i programa.",
      },
      {
        title: "Procjena početnog stanja",
        text: "U prvim tjednima treninga utvrdit ćemo slabe točke na koje trebamo staviti fokus u radu s vašim djetetom i odrediti kvalitetan cilj i plan rada za budućnost.",
      },
      {
        title: "Rad na nedostacima",
        text: "Kad utvrdimo slabe točke, kroz pametan program rada fokusirat ćemo se na njihovo ispravljanje i stvaranje kvalitetnijih temelja za bolji sportski razvoj.",
      },
      {
        title: "Postupna progresija i praćenje napretka",
        text: "Tijekom suradnje kontinuirano ćemo pratiti napredak vašeg djeteta i prilagođavati treninge njegovim sposobnostima.",
      },
    ],
    stepsNote:
      "Postupnim povećanjem opterećenja treninga osigurat ćemo dugoročan i kvalitetan razvoj uz redovitu procjenu i kontrolu.",
    faq: [
      {
        q: "U kojoj dobi dijete može započeti s kondicijskim treningom?",
        a: "Djeca mogu započeti s kondicijskim treningom već u ranoj dobi, pod uvjetom da su sadržaj i opterećenje prilagođeni njihovoj razvojnoj fazi. Kod mlađe djece naglasak je na razvoju osnovnih motoričkih sposobnosti, koordinacije i pravilnih obrazaca kretanja.",
      },
      {
        q: "Je li trening snage siguran za djecu?",
        a: "Da. Pravilno osmišljen i praćen trening snage siguran je i za djecu i za odrasle. Opterećenje se prilagođava njihovim sposobnostima, a naglasak je na pravilnoj tehnici izvođenja vježbi i postupnoj progresiji opterećenja.",
      },
      {
        q: "Može li kondicijski trening usporiti rast djeteta?",
        a: "Ne postoje kvalitetni znanstveni dokazi da pravilno provođen trening snage usporava rast djece. Važno je da se treninzi provode uz stručni nadzor, odgovarajuća opterećenja i poštivanje individualnih razvojnih karakteristika.",
      },
      {
        q: "Koliko puta tjedno dijete treba dodatno trenirati?",
        a: "Učestalost ovisi o dobi, sportu, prethodnom iskustvu i ukupnom tjednom opterećenju. Za mnogu djecu jedan do dva dodatna treninga tjedno dobar su početak, uz usklađivanje s klupskim treninzima i utakmicama.",
      },
      {
        q: "Može li dijete trenirati ako već trenira u sportskom klubu?",
        a: "Naravno. Dodatni kondicijski trening može nadopuniti klupski rad, osobito u razvoju snage, brzine, koordinacije i drugih motoričkih sposobnosti. Pritom vodimo računa o ukupnom opterećenju kako bi dijete imalo dovoljno vremena za oporavak.",
      },
      {
        q: "Jesu li treninzi prilagođeni sportu kojim se dijete bavi?",
        a: "Da. Trening se planira prema dobi, trenutnim sposobnostima, sportskim zahtjevima i ciljevima. Ipak, kod mlađih sportaša prednost dajem razvoju široke baze motoričkih sposobnosti, umjesto prerane usmjerenosti isključivo na zahtjeve jednog sporta.",
      },
      {
        q: "Kada možemo očekivati prve rezultate?",
        a: "Napredak ovisi o početnom stanju, učestalosti treninga i individualnim karakteristikama djeteta. Određene promjene mogu biti vidljive već nakon nekoliko tjedana, dok razvoj snage, brzine i drugih sposobnosti zahtijeva dugoročan i kontinuiran rad.",
      },
    ],
    video: null,
    newsletter: "Savjeti za roditelje mladih sportaša: trening, oporavak i prehrana, jednom mjesečno.",
  },
  {
    id: "sportasi",
    slug: "sportasi",
    short: "Sportaši",
    label: "Sportaši · 16+ godina",
    about: "sportašima",
    title: ["Sportaši."],
    lead: "Poboljšajte fizičke sposobnosti koje čine razliku u vašem sportu.",
    photo: photos.svcSportasi,
    card: photos.cardSportasi,
    band: band(photos.cardSportasi, "center 25%"),
    poster: photos.videoSportasi,
    pick: {
      text: "Dodatan rad na poboljšanju sportskih performansi prema zahtjevima tvog sporta i planu treninga.",
      focus: "Rad na vašim slabim točkama i razvoj brzine, snage, eksplozivnosti i kondicije kako biste mogli pokazati više na terenu.",
      for: "Za sportaše starije od 16 godina koji žele napredovati, biti fizički bolji i ostvariti više u sportu kojim se bave.",
    },
    outcomes: {
      title: "Za 6 mjeseci od danas vi ćete:",
      items: [
        {
          title: "Biti brži i eksplozivniji",
          text: "Kroz rad na brzini i eksplozivnosti poboljšat ćemo vaš prvi korak, brže ćete mijenjati smjer kretanja i biti eksplozivniji u raznim situacijama na terenu.",
        },
        {
          title: "Biti snažniji i otporniji",
          text: "Kroz pametan pristup treningu u teretani trenirat ćete kao sportaši, poboljšati svoju snagu i biti otporniji na ozljede.",
        },
        {
          title: "Imati bolju kondiciju",
          text: "Kondicija će vam biti ista od početka do kraja utakmice, lakše ćete podnositi napore i brže se oporavljati između njih.",
        },
        {
          title: "Imati više samopouzdanja",
          text: "Osjećat ćete se puno sigurnije u svoje sposobnosti, bit ćete odlučniji i imati više prilika pokazati svoje kvalitete.",
        },
      ],
    },
    steps: [
      {
        title: "Inicijalni razgovor",
        text: "Kroz telefonski razgovor upoznat ćemo se i proći vaše ambicije, probleme s kojima se susrećete i stvari koje želite poboljšati. Na temelju toga utvrdit ćemo kako vam mogu pomoći.",
      },
      {
        title: "Procjena početnog stanja",
        text: "U prvim tjednima treninga utvrdit ćemo slabe točke na koje trebamo staviti fokus, gdje imate najviše prostora za napredak i na kojim sposobnostima trebamo najviše raditi.",
      },
      {
        title: "Rad na vašim slabim točkama",
        text: "Kad utvrdimo što vam je potrebno, treninge ćemo uskladiti s vašim klupskim treninzima i utakmicama kako biste napredovali bez nepotrebnog umora.",
      },
      {
        title: "Praćenje napretka",
        text: "Tijekom suradnje redovito ćemo pratiti kako napredujete, kako se osjećate i kako podnosite treninge.",
      },
    ],
    stepsNote: "Cilj suradnje je da znate na čemu radite, zašto to radite i koliko ste napredovali od početka suradnje.",
    faq: [
      {
        q: "Mogu li dodatno trenirati ako već treniram u klubu?",
        a: "Naravno, cilj dodatnog treninga je nadopuniti klupski rad i razvijati sposobnosti koje baš vama trebaju. Treninzi će uvijek biti prilagođeni vašim klupskim obvezama i utakmicama.",
      },
      {
        q: "Hoću li zbog dodatnih treninga biti umoran na utakmicama?",
        a: "Cilj dodatnih treninga nije stvaranje nepotrebnog umora, već poboljšanje vaših performansi. Upravo zato se svaki trening prilagođava vašem tjednom rasporedu, trenutnom stanju i umoru.",
      },
      {
        q: "Koliko puta tjedno trebam dodatno trenirati?",
        a: "Broj dodatnih treninga ovisi o klupskim obvezama, dijelu sezone, vašim sposobnostima i iskustvu. Za većinu sportaša 2–3 treninga tjedno dovoljna su za ostvarivanje svih ciljeva.",
      },
      {
        q: "Jesu li treninzi prilagođeni sportu kojim se bavim?",
        a: "Da. Svaki sport ima drugačije zahtjeve, ali i svaki sportaš ima različite slabosti. Treninzi se prilagođavaju ne samo sportu, nego i vašim potrebama i sposobnostima koje želite poboljšati.",
      },
      {
        q: "Kako ćete znati na kojim sposobnostima trebam raditi?",
        a: "Kroz uvodni razgovor, procjenu vaših trenutnih fizičkih sposobnosti i prve treninge utvrdit ćemo u čemu ste dobri i gdje imate najviše prostora za napredak. Na temelju toga odredit ćemo na čemu trebamo najviše raditi tijekom suradnje.",
      },
      {
        q: "Hoće li me trening snage učiniti sporijim?",
        a: "Ne. Pravilno planiran trening snage pridonijet će tome da budete brži, eksplozivniji i bolje mijenjate smjer kretanja. Ako snagu razvijamo na pravilan način, trening snage bit će vam od ogromne važnosti za poboljšanje sportskih performansi.",
      },
      {
        q: "Mogu li započeti suradnju tijekom natjecateljske sezone?",
        a: "Apsolutno. Ne morate čekati kraj sezone da biste počeli raditi na sebi i svom tijelu. Treninzi će se prilagoditi dijelu sezone u kojem se nalazite, a pritom ćemo paziti da dodatni rad ne naruši vašu spremnost za utakmice.",
      },
      {
        q: "Kada mogu očekivati prve rezultate?",
        a: "Prve promjene u sportskim performansama primijetit ćete nakon 4–8 tjedana. Brzina napretka ipak uvelike ovisi o početnom stanju, redovitosti treninga i oporavku. Cilj suradnje nisu brzi i kratkoročni rezultati, već napredak koji stvarno ima smisla.",
      },
      {
        q: "Kako ćemo pratiti moj napredak?",
        a: "Redovito ćemo pratiti vaše rezultate na treninzima i ocjene na upitnicima koje ćete dobivati svakodnevno te razgovarati o tome kako se osjećate na klupskim treninzima i utakmicama. Cilj je da imate jasnu sliku o tome koliko ste napredovali i na čemu još trebate raditi.",
      },
      {
        q: "Mogu li surađivati s vama ako ne živim u Zagrebu?",
        a: "Da. Kroz online suradnju dobivate kompletnu uslugu prilagođenu vašim ciljevima, obvezama i opremi koja vam je dostupna. Ključna je redovita komunikacija kojom pratimo napredak i prilagođavamo raspored i treninge, neovisno o tome gdje se nalazite.",
      },
    ],
    video: null,
    newsletter: "Trening snage, kondicija i oporavak za sportaše koji žele više, jednom mjesečno.",
  },
  {
    id: "rehab",
    slug: "rehabilitacija",
    short: "Rehabilitacija",
    label: "Rehabilitacija, povratak sportu i svakodnevnom životu",
    about: "rehabilitaciji",
    title: ["Rehabilitacija", "ozljeda."],
    lead: "Vratite se onome što volite.",
    photo: photos.svcRehab,
    card: photos.cardRehab,
    band: band(photos.cardRehab, "center 33%"),
    poster: photos.videoRehab,
    pick: {
      text: "Uspješna rehabilitacija i siguran povratak u sportske aktivnosti nakon ozljede ili operacije.",
      focus: "Postupan i strukturiran povratak svakodnevnim i sportskim aktivnostima kroz rehabilitaciju vaše ozljede.",
      for: "Za sportaše i rekreativce koji se žele postupno vratiti treninzima, sportu ili svakodnevnim aktivnostima.",
    },
    outcomes: {
      title: "Na čemu ćemo raditi tijekom vašeg oporavka?",
      items: [
        {
          title: "Izgradit ćemo snagu",
          text: "Kroz kontrolirano povećanje opterećenja vratit ćemo snagu i sposobnosti koje su oslabile tijekom ozljede.",
        },
        {
          title: "Vratiti povjerenje u pokret",
          text: "Nakon ozljede često se javlja nesigurnost pri izvođenju određenih pokreta. Radit ćemo na vraćanju sigurnosti i samopouzdanja u kretanju.",
        },
        {
          title: "Pripremiti tijelo za opterećenje",
          text: "Postupno ćemo povećavati opterećenje i razvijati sposobnosti potrebne za povratak svakodnevnim aktivnostima, rekreaciji ili sportu.",
        },
        {
          title: "Vratiti vas aktivnostima koje volite",
          text: "Cilj našeg rada je pripremiti vas za povratak aktivnostima kojima se želite baviti, bilo da je riječ o svakodnevnom životu ili sportu.",
        },
      ],
    },
    steps: [
      {
        title: "Inicijalni razgovor",
        text: "Proći ćemo kako se ozljeda dogodila, dosadašnji tijek oporavka i aktivnosti kojima se želite vratiti. Na temelju toga i preporuka liječnika ili fizioterapeuta utvrdit ćemo kako vam mogu pomoći.",
      },
      {
        title: "Procjena početnog stanja",
        text: "Na početku suradnje procijenit ćemo trenutno stanje vašeg tijela i ograničenja koja su još prisutna zbog ozljede. Na temelju toga definirat ćemo ciljeve i put rehabilitacije.",
      },
      {
        title: "Postupan povratak opterećenju",
        text: "Kroz strukturiranu rehabilitaciju vraćat ćemo snagu i fizičke sposobnosti, a opterećenje ćemo postupno prilagođavati vama i tijeku rehabilitacije.",
      },
      {
        title: "Povratak aktivnostima koje volite",
        text: "Tijekom rehabilitacije pratit ćemo vaš napredak i prema njemu prilagođavati program.",
      },
    ],
    stepsNote:
      "Cilj je postupno pripremiti vaše tijelo za zahtjeve svakodnevnih i sportskih aktivnosti kojima se želite vratiti.",
    trainer: {
      bio: "Magistar kineziologije, usmjeren na kondicijsku pripremu i razvoj sportskih sposobnosti. U svom radu povezujem znanstvene informacije, praktično iskustvo i individualni pristup kako bih svakom sportašu omogućio kvalitetan i dugoročan napredak.",
      quote: ["Povratak sportu i životu", "kroz kvalitetnu rehabilitaciju."],
      sub: ["Znanstveno utemeljen pristup", "prilagođen vašem oporavku."],
      points: [
        {
          title: "Jednostavan pristup rehabilitaciji",
          text: "Kvalitetan proces oporavka ne mora biti kompliciran. Svaka vježba i metoda trebaju imati smisao i svrhu, a naglasak je na razumijevanju trenutnog stanja, postupnom vraćanju fizičkih sposobnosti i kvalitetnom povratku aktivnostima.",
        },
        {
          title: "Strukturiran plan oporavka",
          text: "Kvalitetan oporavak zahtijeva odlično strukturiran plan. Program prilagođavam trenutnim sposobnostima, vrsti ozljede i ciljevima, a kroz postupno povećanje opterećenja, praćenje tijeka rehabilitacije i povratne informacije plan kontinuirano prilagođavamo.",
        },
      ],
    },
    faq: [
      {
        q: "Kada mogu započeti s rehabilitacijom nakon ozljede?",
        a: "Početak rehabilitacije ovisi o vrsti i težini ozljede te trenutnom stanju. Kod većine ozljeda rehabilitacija može započeti odmah, uz odgovarajući plan prilagođen vašim sposobnostima, ograničenjima i fazi oporavka.",
      },
      {
        q: "Kako izgleda proces rehabilitacije?",
        a: "Počinjemo razgovorom o ozljedi, dosadašnjem liječenju i trenutnim ograničenjima. Nakon procjene stanja definiramo ciljeve i plan rehabilitacije, a zatim postupno razvijamo snagu, vraćamo povjerenje u pokret, pratimo napredak i prilagođavamo opterećenje do povratka svakodnevnim i sportskim aktivnostima.",
      },
      {
        q: "Mogu li započeti rehabilitaciju ako još uvijek osjećam bol?",
        a: "Bol ne znači da rehabilitaciju treba potpuno izbjegavati. Važno je procijeniti uzrok i karakteristike boli. Ovisno o procjeni, vrsti ozljede i simptomima, program se prilagođava tako da opterećenje bude primjereno vašem stanju.",
      },
      {
        q: "Koliko dugo traje rehabilitacija nakon ozljede?",
        a: "Trajanje ovisi o vrsti i težini ozljede, načinu rehabilitacije i prethodnoj povijesti. Ne postoji univerzalno vrijeme oporavka, pa je teško unaprijed točno odrediti koliko će rehabilitacija trajati.",
      },
      {
        q: "Hoću li se nakon ozljede vratiti na staru razinu?",
        a: "Povratak na staru razinu fizičkih sposobnosti moguć je nakon većine ozljeda, ali ovisi o vrsti i težini ozljede i tijeku oporavka. Kroz strukturiran program rehabilitacije sportaši i rekreativci se vrlo često vrate i na višu razinu od one prije ozljede.",
      },
      {
        q: "Kako ću znati da sam spreman/na za povratak sportu ili svakodnevnim aktivnostima?",
        a: "Spremnost za povratak ne određuje se samo prema vremenu proteklom od ozljede. Važni su snaga, prisutnost simptoma i zahtjevi aktivnosti kojoj se vraćate. Kod povratka sportu procjena uključuje i odgovarajuća testiranja i preporuke za siguran povratak.",
      },
      {
        q: "Je li rehabilitacija namijenjena samo sportašima?",
        a: "Ne. Rehabilitacija je namijenjena i rekreativcima i osobama koje se nakon ozljede žele vratiti svakodnevnim aktivnostima. Sadržaj se prilagođava trenutnim sposobnostima, ograničenjima i ciljevima, bilo da je riječ o sportu, rekreaciji ili svakodnevnom kretanju.",
      },
    ],
    video: null,
    newsletter: "Oporavak, prevencija ozljeda i povratak treningu, jednom mjesečno.",
  },
];

/** Usluga koju /usluge prikazuje dok posjetitelj ne odabere drugu: prva u nizu. */
export const defaultAudience = audiences[0]!;

export const audienceBySlug = (slug: string | undefined) => audiences.find((a) => a.slug === slug);

/** Usluga za putanju: /usluge/{slug}, a sama /usluge je zadana usluga. */
export const audienceForPath = (pathname: string) => {
  const path = pathname.replace(/\/+$/, "");
  if (path === "/usluge") return defaultAudience;
  const match = /^\/usluge\/([^/]+)$/.exec(path);
  return match ? audienceBySlug(match[1]) : undefined;
};

export const audiencePath = (a: AudienceInfo) => `/usluge/${a.slug}`;
