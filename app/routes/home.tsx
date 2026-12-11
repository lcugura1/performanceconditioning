import { pageMeta } from "~/lib/meta";
import { About } from "~/sections/About/About";
import { Contact } from "~/sections/Contact/Contact";
import { Hero } from "~/sections/Hero/Hero";
import { Programs } from "~/sections/Programs/Programs";
import { Reviews } from "~/sections/Reviews/Reviews";
import { Start } from "~/sections/Start/Start";

export const meta = () =>
  pageMeta(
    null,
    "Poboljšaj svoje sportske performanse i ostvari svoj puni potencijal. Kondicijski trener u Zagrebu, uživo i online: djeca sportaši, sportaši i rehabilitacija ozljeda.",
  );

/**
 * Početna: tko, za koga, tko sam ja, kako (uživo/online), što kažu, javi se.
 * Svaka sekcija vodi dalje na svoju stranicu.
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Start />
      <About more />
      <Programs />
      <Reviews />
      <Contact />
    </main>
  );
}
