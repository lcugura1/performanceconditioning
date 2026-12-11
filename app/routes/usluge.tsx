import { defaultAudience } from "~/content/audiences";
import { pageMeta } from "~/lib/meta";
import { ServicePage } from "~/sections/Services/ServicePage";

export const meta = () =>
  pageMeta(
    "Usluge",
    "Kondicijski trening za djecu sportaše, sportaše i rehabilitaciju ozljeda. Pogledaj način rada, korake suradnje i česta pitanja.",
  );

/**
 * /usluge odmah prikazuje cijelu stranicu zadane usluge (defaultAudience);
 * ostale se biraju izbornikom "Usluge" u headeru.
 */
export default function Usluge() {
  return <ServicePage audience={defaultAudience} remember={false} />;
}
