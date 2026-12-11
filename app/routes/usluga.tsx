import { data } from "react-router";
import { audienceBySlug } from "~/content/audiences";
import { pageMeta } from "~/lib/meta";
import { ServicePage } from "~/sections/Services/ServicePage";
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

/** Zasebna stranica jedne usluge: /usluge/djeca-sportasi, /usluge/sportasi, /usluge/rehabilitacija. */
export default function Usluga({ loaderData }: Route.ComponentProps) {
  return <ServicePage audience={audienceBySlug(loaderData.slug)!} />;
}
