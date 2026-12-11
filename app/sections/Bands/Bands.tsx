import { Link } from "react-router";
import { audiencePath, audiences } from "~/content/audiences";
import { setAudience } from "~/features/audience/useAudience";
import "./Bands.scss";

/**
 * Za koga je trening: tri foto trake preko cijele širine, golemi naziv
 * skupine preko fotke; zajedno su visoke koliko i ekran ispod headera.
 * Rubovi su kosi, istim nagibom kao sekcija Programi.
 * Odabir se pamti (useAudience) i preslaže Blog i Recenzije.
 */
export function Bands() {
  return (
    <section className="bands" id="za-koga" aria-label="Za koga je trening">
      <ul className="bands__list">
        {audiences.map((a, i) => (
          <li key={a.id}>
            <Link className="band" to={audiencePath(a)} onClick={() => setAudience(a.id)}>
              <span className="band__img">
                <img
                  className="bw"
                  src={a.band.src}
                  srcSet={a.band.srcSet}
                  sizes={a.band.sizes}
                  alt={a.band.alt}
                  loading={i === 0 ? undefined : "lazy"}
                  decoding="async"
                  style={a.band.position ? { objectPosition: a.band.position } : undefined}
                />
              </span>
              <span className="band__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="band__t">{a.short}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
