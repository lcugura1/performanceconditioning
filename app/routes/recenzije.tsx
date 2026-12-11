import { pageMeta } from "~/lib/meta";
import { Contact } from "~/sections/Contact/Contact";
import { Reviews } from "~/sections/Reviews/Reviews";

export const meta = () =>
  pageMeta("Recenzije", "Što sportaši, roditelji i klijenti kažu o treninzima s Gabrijelom — Google recenzije.");

export default function Recenzije() {
  return (
    <main className="page">
      <Reviews as="h1" limit={Infinity} />
      <Contact />
    </main>
  );
}
