import { useEffect } from "react";
import { Link } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { audiences } from "~/content/audiences";
import { contactNav } from "~/content/site";
import type { AudienceInfo } from "~/content/types";
import { setAudience } from "~/features/audience/useAudience";
import { setServicesMenu, useServicesMenu } from "~/features/services-menu/servicesMenu";
import { SERVICES_MENU_ID } from "~/components/layout/Header/ServicesMenu";
import { BlogCard } from "./BlogCard";
import { NewsletterForm } from "./NewsletterForm";
import { VideoBlock } from "./VideoBlock";
import "./Services.scss";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Sadržaj zasebne stranice skupine (/usluge/{slug}), redom iz Gabrijelovog
 * dokumenta: naslov, fokus i za koga je; svijetla traka "za 6 mjeseci…";
 * koraci suradnje; zatim video, članak i newsletter. Nema drugog reda
 * navigacije: usluga se mijenja izbornikom "Usluge" u headeru, koji otvara i
 * gumb "Promijeni uslugu" uz oznaku. Posjet pamti skupinu, pa Blog i Recenzije
 * prvo prikazuju njezine članke i recenzije.
 */
export function Services({ audience: current, remember = true }: { audience: AudienceInfo; remember?: boolean }) {
  useEffect(() => {
    if (remember) setAudience(current.id);
  }, [current.id, remember]);

  const menuOpen = useServicesMenu();
  const index = audiences.indexOf(current);

  const toggleMenu = () => {
    setServicesMenu(!menuOpen);
    if (menuOpen) return;
    // fokus na trenutnu uslugu u izborniku, da se tipkovnicom odmah bira druga
    requestAnimationFrame(() => {
      document.querySelector<HTMLElement>(`#${SERVICES_MENU_ID} [aria-current="page"]`)?.focus();
    });
  };

  return (
    <>
      <section className="svc">
        <div className="wrap">
          {/* key: prelazak na drugu skupinu ponovno pokreće ulaznu animaciju */}
          <div className="pane feat" key={current.id}>
            <div className="feat__copy">
              <div className="feat__stack">
                <div className="svc__which">
                  <span className="label">
                    {num(index)} / {num(audiences.length - 1)} · {current.label}
                  </span>
                  <button
                    className="svc__switch"
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls={SERVICES_MENU_ID}
                    data-services-toggle
                    onClick={toggleMenu}
                  >
                    Promijeni uslugu
                    <Icon name="chevronDown" />
                  </button>
                </div>
                <h1 className="disp feat__h">
                  {current.title.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="feat__lead">{current.lead}</p>
              </div>
              <div className="feat__stack">
                <dl className="spec">
                  <div>
                    <dt className="label">Fokus</dt>
                    <dd>{current.pick.focus}</dd>
                  </div>
                  <div>
                    <dt className="label">Za koga je ovo?</dt>
                    <dd>{current.pick.for}</dd>
                  </div>
                </dl>
                <div className="btns">
                  <Link className="pill pill--white" to={contactNav.to}>
                    Pošalji poruku
                    <span className="pill__dot">
                      <Icon name="arrowRight" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="feat__media">
              <img
                src={current.photo.src}
                srcSet={current.photo.srcSet}
                sizes={current.photo.sizes}
                alt={current.photo.alt}
                decoding="async"
                fetchPriority="high"
                style={current.photo.position ? { objectPosition: current.photo.position } : undefined}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="gains">
        <div className="wrap">
          <h2 className="disp gains__h rv">{current.outcomes.title}</h2>
          <ol className="gains__list">
            {current.outcomes.items.map((item, i) => (
              <li className={`gain rv rd${i + 1}`} key={item.title}>
                <span className="gain__n">{num(i)}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="svc svc--steps">
        <div className="wrap">
          <div className="steps__head">
            <h2>Koraci suradnje</h2>
            <span className="label">Od prvog razgovora do rezultata</span>
          </div>
          <ol className="steps">
            {current.steps.map((step, i) => (
              <li className="step" key={step.title}>
                <span className="step__n">{num(i)}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="steps__note">{current.stepsNote}</p>

          <div className="media-row" id="video">
            <VideoBlock video={current.video} poster={current.poster} title={`Video o ${current.about}`} />
            <BlogCard audience={current.id} />
          </div>

          <NewsletterForm audience={current} />
        </div>
      </section>
    </>
  );
}
