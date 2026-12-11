import { Link } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { audiencePath, audiences } from "~/content/audiences";
import { startHere } from "~/content/site";
import { setAudience, useAudience } from "~/features/audience/useAudience";
import { cx } from "~/lib/cx";
import "./Start.scss";

type Props = {
  /** h1 kad je sekcija glavni sadržaj stranice (/usluge) */
  as?: "h1" | "h2";
};

/**
 * "Za koga je trening?": tri kartice skupina, svaka vodi na zasebnu stranicu
 * skupine. Odabir se pamti (useAudience) i preslaže Blog i Recenzije.
 */
export function Start({ as: Title = "h2" }: Props) {
  const selected = useAudience();

  return (
    <section className="start" id="za-koga">
      <div className="wrap">
        <div className="start__head rv">
          <Title className="disp">
            {startHere.title[0]}
            <br />
            {startHere.title[1]}
          </Title>
        </div>

        <div className="cards">
          {audiences.map((a, i) => (
            <Link
              className={cx("scard rv", i > 0 && `rd${i}`, a.id === selected && "is-on")}
              to={audiencePath(a)}
              key={a.id}
              onClick={() => setAudience(a.id)}
            >
              <span className="scard__img">
                <img
                  src={a.card.src}
                  srcSet={a.card.srcSet}
                  sizes={a.card.sizes}
                  alt={a.card.alt}
                  loading="lazy"
                  decoding="async"
                  style={a.card.position ? { objectPosition: a.card.position } : undefined}
                />
              </span>
              <span className="scard__lbl">
                {a.short}
                <small>{String(i + 1).padStart(2, "0")}</small>
              </span>
              <span className="scard__txt">{a.pick.text}</span>
              <span className="scard__more">
                Saznaj više
                <Icon name="arrowRight" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
