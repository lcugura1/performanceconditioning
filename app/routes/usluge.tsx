import { pageMeta } from "~/lib/meta";
import { Contact } from "~/sections/Contact/Contact";
import { Start } from "~/sections/Start/Start";

export const meta = () =>
  pageMeta(
    "Usluge",
    "Kondicijski trening za djecu sportaše, sportaše i rehabilitaciju ozljeda. Odaberi skupinu i pogledaj način rada.",
  );

export default function Usluge() {
  return (
    <main className="page">
      <Start as="h1" />
      <Contact />
    </main>
  );
}
