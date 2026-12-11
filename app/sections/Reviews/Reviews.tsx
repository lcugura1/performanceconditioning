import { Stars } from "~/components/ui/Icon";
import { reviews, reviewScore } from "~/content/site";
import { orderByAudience, useAudience } from "~/features/audience/useAudience";
import { cx } from "~/lib/cx";
import "./Reviews.scss";

const SHOWN = 3;

type Props = {
  /** h1 kad je sekcija glavni sadržaj zasebne stranice */
  as?: "h1" | "h2";
  /** koliko recenzija; na stranici /recenzije sve */
  limit?: number;
};

/** Ocjena lijevo, recenzije desno; recenzije odabrane skupine idu prve. */
export function Reviews({ as: Title = "h2", limit = SHOWN }: Props) {
  const audience = useAudience();
  const shown = orderByAudience(reviews, audience, (r) => r.audience ?? "sportasi").slice(0, limit);
  const rating = reviewScore.rating.toFixed(1).replace(".", ",");

  return (
    <section className="rev" id="recenzije">
      <div className="wrap rev__grid">
        <div className="rev__score rv">
          <Title className="label">Što kažu sportaši</Title>
          <span className="disp" aria-label={`Ocjena ${rating} od 5`}>
            {rating}
          </span>
          <div>
            <Stars />
            <a className="label rev__src" href={reviewScore.url ?? undefined} target="_blank" rel="noopener">
              Google recenzije{reviewScore.count ? ` · ${reviewScore.count}` : null}
            </a>
          </div>
        </div>

        {shown.map((r, i) => (
          <blockquote className={cx("rq rv", `rd${i + 1}`)} key={r.author}>
            <p>„{r.quote}"</p>
            <footer>
              <b>{r.author}</b>
              {r.source}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
