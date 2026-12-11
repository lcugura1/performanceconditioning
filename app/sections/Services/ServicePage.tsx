import type { AudienceInfo } from "~/content/types";
import { About } from "~/sections/About/About";
import { Contact } from "~/sections/Contact/Contact";
import { Faq } from "~/sections/Faq/Faq";
import { Reviews } from "~/sections/Reviews/Reviews";
import { Start } from "~/sections/Start/Start";
import { Services } from "./Services";

type Props = {
  audience: AudienceInfo;
  /** false na /usluge: zadana usluga nije posjetiteljev odabir, pa se ne pamti */
  remember?: boolean;
};

/**
 * Cijela stranica jedne usluge, redom kao u Gabrijelovom dokumentu: usluga,
 * tko sam ja, česta pitanja; zatim ostale usluge, recenzije i kontakt.
 * Ista je na /usluge (zadana usluga) i na /usluge/{slug}.
 */
export function ServicePage({ audience, remember = true }: Props) {
  return (
    <main className="page">
      <Services audience={audience} remember={remember} />
      <About trainer={audience.trainer} />
      <Faq items={audience.faq} />
      <Start except={audience.id} />
      <Reviews />
      <Contact />
    </main>
  );
}
