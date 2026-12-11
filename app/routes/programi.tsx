import { pageMeta } from "~/lib/meta";
import { Contact } from "~/sections/Contact/Contact";
import { Programs } from "~/sections/Programs/Programs";

export const meta = () =>
  pageMeta(
    "Programi",
    "Osobni trening uživo u teretani ili na terenu i online suradnja za sportaše, djecu sportaše i rehabilitaciju ozljeda.",
  );

export default function Programi() {
  return (
    <main className="page">
      <Programs as="h1" />
      <Contact />
    </main>
  );
}
