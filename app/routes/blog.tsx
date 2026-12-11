import { pageMeta } from "~/lib/meta";
import { Blog } from "~/sections/Blog/Blog";

export const meta = () =>
  pageMeta("Blog", "Kratki članci o treningu, oporavku i razvoju mladih sportaša.");

export default function BlogPage() {
  return (
    <main className="page">
      <Blog as="h1" />
    </main>
  );
}
