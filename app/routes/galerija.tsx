import { pageMeta } from "~/lib/meta";
import { Gallery } from "~/sections/Gallery/Gallery";

export const meta = () => pageMeta("Galerija", "Fotografije s treninga u teretani i na terenu.");

export default function Galerija() {
  return (
    <main className="page">
      <Gallery as="h1" layout="grid" />
    </main>
  );
}
