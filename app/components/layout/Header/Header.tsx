import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { audienceForPath, audiencePath, audiences } from "~/content/audiences";
import { contactNav, nav } from "~/content/site";
import { setServicesMenu, useServicesMenu } from "~/features/services-menu/servicesMenu";
import { cx } from "~/lib/cx";
import { Logo } from "../Logo/Logo";
import { SERVICES_MENU_ID, ServicesMenu } from "./ServicesMenu";
import { useHeaderScroll } from "./useHeaderScroll";
import { useMobileMenu } from "./useMobileMenu";
import "./Header.scss";

const SERVICES = "/usluge";
const mobileNav = [...nav, contactNav];
// miš izađe iz headera → izbornik se zatvara nakon kratke pauze (dijagonalni pokret)
const HOVER_CLOSE_MS = 220;

/**
 * Proziran na vrhu stranice, tamno staklo nakon skrola; ispod 1100px burger i
 * izbornik preko cijelog ekrana. Svaka stavka vodi na zasebnu stranicu;
 * NavLink trenutnoj stavci daje aria-current="page" (Header.scss).
 * "Usluge" otvara padajući izbornik s tri usluge (klik, ili prelazak mišem).
 */
export function Header() {
  const solid = useHeaderScroll();
  const menu = useMobileMenu();
  const servicesOpen = useServicesMenu();
  const { pathname } = useLocation();
  const current = audienceForPath(pathname);

  const headerRef = useRef<HTMLElement>(null);
  const servicesBtn = useRef<HTMLButtonElement>(null);
  const openedByHover = useRef(false);
  const closeTimer = useRef<number>(undefined);

  const closeServices = () => {
    window.clearTimeout(closeTimer.current);
    openedByHover.current = false;
    setServicesMenu(false);
  };

  // nova stranica zatvara izbornik
  useEffect(closeServices, [pathname]);

  // Esc i klik izvan headera zatvaraju izbornik
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const inside = headerRef.current?.contains(document.activeElement);
      closeServices();
      if (inside) servicesBtn.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (headerRef.current?.contains(target)) return;
      // gumb "Promijeni uslugu" na stranici sam mijenja stanje
      if ((target as Element).closest?.("[data-services-toggle]")) return;
      closeServices();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [servicesOpen]);

  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (!servicesOpen) {
      openedByHover.current = true;
      setServicesMenu(true);
    }
  };

  const hoverLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !openedByHover.current) return;
    closeTimer.current = window.setTimeout(closeServices, HOVER_CLOSE_MS);
  };

  const toggleServices = () => {
    window.clearTimeout(closeTimer.current);
    // klik nakon prelaska mišem "zaključava" izbornik otvorenim
    if (servicesOpen && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setServicesMenu(!servicesOpen);
  };

  // fokus izlazi iz headera (Tab) → izbornik se zatvara
  const onBlur = (e: React.FocusEvent) => {
    if (servicesOpen && !headerRef.current?.contains(e.relatedTarget as Node | null)) closeServices();
  };

  const toggleMobile = () => {
    closeServices();
    menu.toggle();
  };

  return (
    <>
      <header
        className={cx("hdr", (solid || menu.open || servicesOpen) && "is-solid")}
        ref={headerRef}
        onPointerEnter={() => window.clearTimeout(closeTimer.current)}
        onPointerLeave={hoverLeave}
        onBlur={onBlur}
      >
        <div className="wrap hdr__row">
          <Logo onClick={menu.close} />

          <nav className="nav" aria-label="Glavna navigacija">
            {nav.map((item) =>
              item.to === SERVICES ? (
                <button
                  key={item.to}
                  className={cx("nav__btn", current && "is-current")}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls={SERVICES_MENU_ID}
                  onClick={toggleServices}
                  onPointerEnter={hoverOpen}
                  ref={servicesBtn}
                >
                  {item.label}
                  <Icon name="chevronDown" />
                </button>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === "/"}>
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <Link className="pill pill--white" to={contactNav.to} onClick={menu.close}>
            Javi se
          </Link>

          <button
            className="burger"
            type="button"
            aria-expanded={menu.open}
            aria-controls="mobile-menu"
            aria-label={menu.open ? "Zatvori izbornik" : "Otvori izbornik"}
            onClick={toggleMobile}
            ref={menu.burgerRef}
          >
            <Icon name={menu.open ? "close" : "menu"} />
          </button>
        </div>

        {servicesOpen && <ServicesMenu current={current} onPick={closeServices} />}
      </header>

      {menu.open && (
        <nav className="mnav" id="mobile-menu" aria-label="Mobilni izbornik">
          {mobileNav.map((item) => (
            <div className="mnav__item" key={item.to}>
              <NavLink to={item.to} end={item.to === "/"} onClick={menu.close}>
                {item.label}
              </NavLink>
              {item.to === SERVICES && (
                <ul className="mnav__sub">
                  {audiences.map((a) => (
                    <li key={a.id}>
                      <Link
                        to={audiencePath(a)}
                        aria-current={a.id === current?.id ? "page" : undefined}
                        onClick={menu.close}
                      >
                        {a.short}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
      )}
    </>
  );
}
