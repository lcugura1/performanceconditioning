import { pageMeta } from "~/lib/meta";
import { About } from "~/sections/About/About";
import { Gallery } from "~/sections/Gallery/Gallery";

export const meta = () =>
  pageMeta(
    "O meni",
    "Gabrijel, magistar kineziologije i kondicijski trener u Zagrebu: 5+ godina iskustva, 100+ sportaša i 3000+ odrađenih treninga.",
  );

export default function OMeni() {
  return (
    <main className="page">
      <About as="h1" />
      <Gallery />
    </main>
  );
}
