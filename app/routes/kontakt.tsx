import { pageMeta } from "~/lib/meta";
import { Contact } from "~/sections/Contact/Contact";

export const meta = () =>
  pageMeta("Kontakt", "Javi se i dogovorimo prvi trening — Kuzminečka 10A, Vrbani, Zagreb · +385 99 299 4492.");

export default function Kontakt() {
  return (
    <main className="page">
      <Contact as="h1" />
    </main>
  );
}
