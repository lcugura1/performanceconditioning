import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

// Svaka stavka navigacije je zasebna stranica (ne sidro na početnoj).
export default [
  layout("components/layout/SiteLayout/SiteLayout.tsx", [
    index("routes/home.tsx"),
    route("usluge", "routes/usluge.tsx"),
    route("usluge/:skupina", "routes/usluga.tsx"),
    route("programi", "routes/programi.tsx"),
    route("o-meni", "routes/o-meni.tsx"),
    route("recenzije", "routes/recenzije.tsx"),
    route("blog", "routes/blog.tsx"),
    route("galerija", "routes/galerija.tsx"),
    route("kontakt", "routes/kontakt.tsx"),
  ]),
] satisfies RouteConfig;
