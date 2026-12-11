import { gallery } from "~/content/site";
import "./Gallery.scss";

// Traka se vrti beskonačno: niz se ponavlja dvaput, animacija ide do -50 %.
const loop = [...gallery, ...gallery];

type Props = {
  /** h1 kad je sekcija glavni sadržaj zasebne stranice */
  as?: "h1" | "h2";
  /** "grid": sve fotke odjednom (stranica /galerija); "strip": traka koja se vrti */
  layout?: "strip" | "grid";
};

/** Traka fotki koja se sama vrti (staje dok je miš iznad nje) ili mreža svih fotki. */
export function Gallery({ as: Title = "h2", layout = "strip" }: Props) {
  return (
    <section className="gal" id="galerija">
      <div className="wrap gal__head rv">
        <Title className="disp">S terena.</Title>
      </div>
      {layout === "grid" ? (
        <ul className="wrap gal__grid">
          {gallery.map((photo, i) => (
            <li className={`gal__item gal__item--${photo.shape}`} key={i}>
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes="(max-width: 560px) 100vw, (max-width: 820px) 50vw, 33vw"
                alt={photo.alt}
                loading={i < 3 ? "eager" : "lazy"}
                decoding="async"
              />
            </li>
          ))}
        </ul>
      ) : (
      <div className="strip">
        <div className="strip__track">
          {loop.map((photo, i) => (
            <div className={`strip__item strip__item--${photo.shape}`} key={i} aria-hidden={i >= gallery.length}>
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes={photo.sizes}
                alt={i < gallery.length ? photo.alt : ""}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
      )}
    </section>
  );
}
