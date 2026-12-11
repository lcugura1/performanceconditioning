import { Link } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { photos } from "~/content/photos";
import { trainer as defaultTrainer } from "~/content/site";
import type { TrainerIntro } from "~/content/types";
import "./About.scss";

type Props = {
  /** h1 na /o-meni, inače h2 */
  as?: "h1" | "h2";
  /** inačica teksta (rehabilitacija ima svoju) */
  trainer?: TrainerIntro;
  /** link "Više o meni" (početna) */
  more?: boolean;
};

/**
 * "Tko sam ja?": tri stupca. Uvod lijevo, uokvireni portret u sredini s
 * citatom kao svijetlom etiketom preko ruba fotke, dvije numerirane točke desno.
 */
export function About({ as: Title = "h2", trainer = defaultTrainer, more = false }: Props) {
  return (
    <section className="about">
      <div className="wrap about__grid">
        <div className="about__main rv">
          <span className="label">O treneru</span>
          <Title className="title">Tko sam ja?</Title>
          <p>{trainer.bio}</p>
          <span className="label about__where">Zagreb · uživo i online</span>
          {more && (
            <Link className="ulink" to="/o-meni">
              Više o meni
              <Icon name="arrowRight" />
            </Link>
          )}
        </div>

        <figure className="about__fig rv rd1">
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
          <figcaption className="about__quote">
            {trainer.quote[0]}
            <br />
            {trainer.quote[1]}
          </figcaption>
        </figure>

        <div className="about__side rv rd2">
          <p className="label">{trainer.sub}</p>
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
    </section>
  );
}
