import { Link } from "react-router";
import { Grain } from "~/components/ui/Grain";
import { Icon } from "~/components/ui/Icon";
import { photos } from "~/content/photos";
import { contactNav, hero } from "~/content/site";
import { HeroStats } from "./HeroStats";
import "./Hero.scss";

// kašnjenje ulazne animacije po retku naslova (vidi .dl1–.dl4 u _motion.scss)
const lineDelay = ["dl1", "dl2", "dl3", "dl4"];

/** Jedino sidro na stranici: glatko do "Za koga je trening?" ispod hera. */
function scrollToStart(e: React.MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById("za-koga");
  if (!target) return;
  e.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}

export function Hero() {
  const photo = photos.heroGym;

  return (
    <header className="hero" id="top">
      <div className="hero__bg">
        <img
          className="bw"
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={photo.sizes}
          alt={photo.alt}
          style={{ objectPosition: photo.position }}
          fetchPriority="high"
        />
        <span className="grid-ov" />
        <Grain />
      </div>
      <div className="hero__shade" />

      <div className="wrap hero__in">
        <h1 className="disp hero__h">
          {hero.title.map((block, b) => (
            <span className={b === 0 ? "hero__l" : "hero__r"} key={b}>
              {block.map((line, i) => (
                <span className="ln" key={line}>
                  <span className={lineDelay[b * 2 + i]}>{line}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero__bottom">
          <div className="in dl5">
            <p className="hero__lead">{hero.lead}</p>
            <div className="btns">
              <Link className="pill pill--white" to={contactNav.to}>
                {hero.cta}
                <span className="pill__dot">
                  <Icon name="arrowRight" />
                </span>
              </Link>
              {/* na mobitelu izgleda kao podcrtani link (Hero.scss) */}
              <a className="pill pill--line hero__more" href="#za-koga" onClick={scrollToStart}>
                {hero.secondary}
                <Icon name="arrowDownRight" />
              </a>
            </div>
          </div>
        </div>

        <HeroStats />
      </div>
    </header>
  );
}
