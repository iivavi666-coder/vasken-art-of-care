import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { ARTISTS } from "@/lib/salon";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

const BASE_URL = "https://vaskensalon.shop";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        const artistRouteId = "/artists_/$slug";
        if (isSitemapRouteIncluded(router.routesById[artistRouteId])) {
          for (const artist of ARTISTS) {
            const location = router.buildLocation({
              to: "/artists/$slug",
              params: { slug: artist.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, artistRouteId);
            if (path) entries.push({ path });
          }
        }
        if (entries.length === 0) {
          return new Response("No public pages are included in this sitemap.", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
