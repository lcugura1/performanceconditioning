import { Link } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { audiencePath, audiences } from "~/content/audiences";
import type { AudienceInfo } from "~/content/types";

export const SERVICES_MENU_ID = "usluge-izbornik";

type Props = {
  current: AudienceInfo | undefined;
  onPick: () => void;
};

/**
 * Padajući izbornik usluga ispod headera: tri usluge s fotkom i jednom
 * rečenicom. Trenutna usluga ima aria-current i kosi lime potez ispred imena.
 */
export function ServicesMenu({ current, onPick }: Props) {
  return (
    <div className="drop" id={SERVICES_MENU_ID}>
      <ul className="wrap drop__list">
        {audiences.map((a) => (
          <li key={a.id}>
            <Link
              className="dcard"
              to={audiencePath(a)}
              aria-current={a.id === current?.id ? "page" : undefined}
              onClick={onPick}
            >
              <span className="dcard__img">
                <img
                  src={a.card.src}
                  srcSet={a.card.srcSet}
                  sizes="8rem"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={a.card.position ? { objectPosition: a.card.position } : undefined}
                />
              </span>
              <span className="dcard__body">
                <span className="dcard__name">{a.short}</span>
                <span className="dcard__txt">{a.pick.text}</span>
              </span>
              <Icon name="arrowRight" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
