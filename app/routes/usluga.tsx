import { data } from "react-router";
import { audienceBySlug } from "~/content/audiences";
import { pageMeta } from "~/lib/meta";
import { About } from "~/sections/About/About";
import { Contact } from "~/sections/Contact/Contact";
import { Faq } from "~/sections/Faq/Faq";
import { Reviews } from "~/sections/Reviews/Reviews";
import { Services } from "~/sections/Services/Services";
import type { Route } from "./+types/usluga";

// Prerender (react-router.config.ts) izrađuje po jednu stranicu za svaku skupinu.
export function loader({ params }: Route.LoaderArgs) {
  const audience = audienceBySlug(params.skupina);
  if (!audience) throw data(null, { status: 404 });
  return { slug: audience.slug };
}

export const meta = ({ loaderData }: Route.MetaArgs) => {
  const audience = audienceBySlug(loaderData?.slug);
  return audience ? pageMeta(audience.short, audience.lead) : pageMeta("Stranica ne postoji", "");
};

/**
 * Zasebna stranica jedne skupine (/usluge/djeca-sportasi, /usluge/sportasi,
 * /usluge/rehabilitacija), redom kao u Gabrijelovom dokumentu: usluga, tko sam
 * ja, česta pitanja; zatim recenzije i kontakt.
 */
export default function Usluga({ loaderData }: Route.ComponentProps) {
  const audience = audienceBySlug(loaderData.slug)!;
  return (
    <main className="page">
      <Services audience={audience} />
      <About trainer={audience.trainer} />
      <Faq items={audience.faq} />
      <Reviews />
      <Contact />
    </main>
  );
}
