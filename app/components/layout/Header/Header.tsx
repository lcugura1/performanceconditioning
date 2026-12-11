import { Link, NavLink } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { contactNav, nav } from "~/content/site";
import { cx } from "~/lib/cx";
import { Logo } from "../Logo/Logo";
import { useHeaderScroll } from "./useHeaderScroll";
import { useMobileMenu } from "./useMobileMenu";
import "./Header.scss";

const mobileNav = [...nav, contactNav];

/**
 * Proziran na vrhu stranice, tamno staklo nakon skrola; ispod 1100px burger i
 * izbornik preko cijelog ekrana. Svaka stavka vodi na zasebnu stranicu;
 * NavLink trenutnoj stavci daje aria-current="page" (Header.scss).
 */
export function Header() {
  const solid = useHeaderScroll();
  const menu = useMobileMenu();

  return (
    <>
      <header className={cx("hdr", (solid || menu.open) && "is-solid")}>
        <div className="wrap hdr__row">
          <Logo onClick={menu.close} />

          <nav className="nav" aria-label="Glavna navigacija">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"}>
                {item.label}
              </NavLink>
            ))}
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
            onClick={menu.toggle}
            ref={menu.burgerRef}
          >
            <Icon name={menu.open ? "close" : "menu"} />
          </button>
        </div>
      </header>

      {menu.open && (
        <nav className="mnav" id="mobile-menu" aria-label="Mobilni izbornik">
          {mobileNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={menu.close}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </>
  );
}
