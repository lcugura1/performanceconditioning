import { photos } from "~/content/photos";
import { trainer as defaultTrainer } from "~/content/site";
import type { TrainerIntro } from "~/content/types";
import "./About.scss";

type Props = {
  /** inačica teksta (rehabilitacija ima svoju) */
  trainer?: TrainerIntro;
};

/**
 * "Tko sam ja?": veliki naslov i uvod, portret s citatom i potpisom, dva
 * principa.
 */
export function About({ trainer = defaultTrainer }: Props) {
  // "Magistar kineziologije" je istaknut: dio uvoda do prvog zareza
  const cut = trainer.bio.indexOf(",");
  const [strong, rest] = cut > 0 ? [trainer.bio.slice(0, cut), trainer.bio.slice(cut)] : ["", trainer.bio];

  return (
    <section className="about" id="o-meni">
      <div className="wrap">
        <div className="about__top">
          <h2 className="disp about__h rv">
            Tko sam
            <br />
            ja?
          </h2>
          <p className="about__lead rv rd1">
            {strong && <strong>{strong}</strong>}
            {rest}
          </p>
        </div>

        <div className="about__grid">
          <div className="rv">
            <figure className="about__fig">
              <div className="about__photo">
                <img
                  src={photos.about.src}
                  srcSet={photos.about.srcSet}
                  sizes={photos.about.sizes}
                  alt={photos.about.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: photos.about.position }}
                />
              </div>
              <blockquote className="about__quote">
                <p>
                  {trainer.quote[0]}
                  <br />
                  {trainer.quote[1]}
                </p>
                <footer>Gabrijel · kondicijski trener</footer>
              </blockquote>
            </figure>
            <div className="about__sig">
              <strong>Gabrijel</strong>
              <span className="label">Zagreb · uživo i online</span>
            </div>
          </div>

          <div className="about__side rv rd1">
            <p className="about__kick">
              {trainer.sub[0]} <span>{trainer.sub[1]}</span>
            </p>
            <ol className="about__points">
              {trainer.points.map((point, i) => (
                <li key={point.title}>
                  <span className="about__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
