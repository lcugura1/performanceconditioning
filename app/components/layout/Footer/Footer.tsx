import { Link } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { contact, contactNav, nav, siteName } from "~/content/site";
import { Logo } from "../Logo/Logo";
import "./Footer.scss";

const direct = contact.links.filter((l) => l.group === "direct");
const instagram = contact.links.find((l) => l.label === "Instagram");
const email = contact.links.find((l) => l.label === "Email");

// pločice: WhatsApp je glavni poziv (puna bijela), Instagram i e-mail s obrubom
const tiles = [
  { label: "WhatsApp", href: contact.whatsapp, external: true, main: true },
  ...(instagram ? [{ label: "Instagram", href: instagram.href, external: true, main: false }] : []),
  ...(email ? [{ label: "E-mail", href: email.href, external: false, main: false }] : []),
];

// Početna je samo u desktop navigaciji; na mobitelu su stavke numerirane 01–07
const links = [...nav, contactNav];
const numbered = links.filter((l) => l.to !== "/");

const ext = (external?: boolean) => (external ? { target: "_blank", rel: "noopener" } : {});

function toTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}

/**
 * Podnožje iz handoffa (design/performance-conditioning-footer.zip): logo,
 * pločice za javljanje, kontakt redci, navigacija i veliki natpis.
 * Desktop iznad 820px, ispod toga mobilni raspored (Footer.scss).
 */
export function Footer() {
  return (
    <footer className="ft" aria-label="Podnožje">
      <div className="wrap ft__in">
        <div className="ft__head">
          <div className="ft__brand">
            <Logo />
            <p>Kondicijski trener · Zagreb · uživo i online</p>
          </div>

          <button className="ft__up ft__up--round" type="button" aria-label="Natrag na vrh" onClick={toTop}>
            <Icon name="arrowUp" />
          </button>

          <div className="ft__tiles">
            {tiles.map((t) => (
              <a key={t.label} className={t.main ? "ft__tile ft__tile--main" : "ft__tile"} href={t.href} {...ext(t.external)}>
                <Icon name="arrowUpRight" />
                {t.label}
              </a>
            ))}
          </div>
        </div>

        <div className="ft__mid">
          <div className="ft__contact">
            {direct.map((l) => (
              <a key={l.label} className="ft__row" href={l.href} {...ext(l.external)}>
                <span className="label">{l.label}</span>
                <b>{l.value}</b>
                <Icon name="arrowUpRight" />
              </a>
            ))}
          </div>

          <nav className="ft__nav" aria-label="Navigacija u podnožju">
            {links.map((item) => {
              const n = numbered.indexOf(item);
              return (
                <Link key={item.to} to={item.to} className={item.to === "/" ? "is-home" : undefined}>
                  {n >= 0 && (
                    <span className="ft__navtop" aria-hidden="true">
                      <span className="ft__n">{String(n + 1).padStart(2, "0")}</span>
                      <Icon name="arrowUpRight" />
                    </span>
                  )}
                  <span className="ft__navname">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* © iznad velikog natpisa; na desktopu desno gumb za povratak na vrh */}
        <div className="ft__legal">
          <span>
            © {new Date().getFullYear()} {siteName}
          </span>
          <button className="ft__up ft__up--bottom" type="button" aria-label="Natrag na vrh" onClick={toTop}>
            <Icon name="arrowUp" />
          </button>
        </div>

        {/* desktop: jedan redak, mjeri se prema širini sadržaja */}
        <div className="ft__word" aria-hidden="true">
          Performance
        </div>

        {/* mobitel: dva retka koja se uvijek točno rastegnu na širinu ekrana */}
        <svg className="ft__svgword" viewBox="0 0 390 95" aria-hidden="true" focusable="false">
          <text x="8" y="47" textLength="374" lengthAdjust="spacingAndGlyphs">
            PERFORMANCE
          </text>
          <text x="8" y="93" textLength="374" lengthAdjust="spacingAndGlyphs">
            CONDITIONING
          </text>
        </svg>
      </div>
    </footer>
  );
}
