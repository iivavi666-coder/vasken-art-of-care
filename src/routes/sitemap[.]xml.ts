import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { ARTISTS, SITE_URL } from "@/lib/salon";
import { SERVICE_PAGES } from "@/lib/service-pages";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

const BASE_URL = SITE_URL;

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
        const serviceRouteId = "/$service";
        if (isSitemapRouteIncluded(router.routesById[serviceRouteId])) {
          for (const page of SERVICE_PAGES) {
            const location = router.buildLocation({
              to: "/$service",
              params: { service: page.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, serviceRouteId);
            if (path) entries.push({ path });
          }
        }
        // Published journal articles come from the database; a failed read leaves the rest intact.
        const articleRouteId = "/blog_/$slug";
        if (isSitemapRouteIncluded(router.routesById[articleRouteId])) {
          try {
            const { fetchArticleSitemapEntries } = await import("@/lib/articles.server");
            for (const article of await fetchArticleSitemapEntries()) {
              const location = router.buildLocation({
                to: "/blog/$slug",
                params: { slug: article.slug },
                search: () => ({}),
                hash: "",
              });
              const path = sitemapPathForLocation(router, location, articleRouteId);
              if (path)
                entries.push(article.lastmod ? { path, lastmod: article.lastmod } : { path });
            }
          } catch (error) {
            console.error("[sitemap] journal articles unavailable", error);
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
