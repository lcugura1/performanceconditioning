import type { Config } from "@react-router/dev/config";
import { audiences } from "./app/content/audiences";

// Potpuno statična stranica: nema runtime servera, svaka ruta se pri buildu
// renderira u HTML (build/client) i hosta kao statični fajlovi na Cloudflareu.
export default {
  ssr: false,
  async prerender({ getStaticPaths }) {
    // getStaticPaths daje rute bez parametara; stranice skupina se dodaju ručno.
    return [...getStaticPaths(), ...audiences.map((a) => `/usluge/${a.slug}`)];
  },
} satisfies Config;
