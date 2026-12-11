import type { FaqItem } from "~/content/types";
import "./Faq.scss";

/**
 * Česta pitanja jedne skupine: naslov lijevo (na desktopu ostaje na mjestu
 * dok se pitanja skrolaju), pitanja desno kao <details>, rade i bez JS-a.
 */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section className="faq">
      <div className="wrap faq__grid">
        <div className="faq__head rv">
          <span className="label">FAQ</span>
          <h2 className="title">Česta pitanja</h2>
        </div>

        <div className="faq__list">
          {items.map((item, i) => (
            <details className="faq__item" key={item.q}>
              <summary>
                <span className="faq__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq__q">{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
