import { QueryClient } from "@tanstack/react-query";
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { ARTISTS } from "@/lib/salon";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
} from "./sitemap";
import { SERVICE_PAGES } from "./service-pages";

describe("Vasken public sitemap", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it("includes all twelve public static pages without the sitemap endpoint or slug template", () => {
    expect(sitemapStaticPaths(router)).toEqual([
      "/",
      "/artists",
      "/blog",
      "/consultation",
      "/contact",
      "/gifts",
      "/highlights",
      "/policies",
      "/products",
      "/salon",
      "/services",
      "/vasken",
    ]);
  });

  it("resolves every real artist profile from the same collection as the page", () => {
    const paths = ARTISTS.map((artist) =>
      sitemapPathForLocation(
        router,
        router.buildLocation({
          to: "/artists/$slug",
          params: { slug: artist.slug },
          search: () => ({}),
          hash: "",
        }),
        "/artists_/$slug",
      ),
    );
    expect(paths).toEqual([
      "/artists/alinda",
      "/artists/arta",
      "/artists/aysen",
      "/artists/lisa",
      "/artists/mauro",
      "/artists/unal",
    ]);
  });

  it("resolves every service search page at its own top-level address", () => {
    const paths = SERVICE_PAGES.map((page) =>
      sitemapPathForLocation(
        router,
        router.buildLocation({
          to: "/$service",
          params: { service: page.slug },
          search: () => ({}),
          hash: "",
        }),
        "/$service",
      ),
    );
    expect(paths).toEqual([
      "/balayage",
      "/hair-color",
      "/color-correction",
      "/haircuts",
      "/blowouts",
      "/keratin-treatment",
      "/hair-treatments",
      "/hair-extensions",
    ]);
  });

  it("uses the salon public domain and omits invented modification dates", () => {
    const xml = sitemapXML("https://www.vaskensalon.com", [
      { path: "/" },
      { path: "/contact" },
      { path: "/" },
    ]);
    expect(xml.match(/<loc>/g)).toHaveLength(2);
    expect(xml).toContain("<loc>https://www.vaskensalon.com/</loc>");
    expect(xml).toContain("<loc>https://www.vaskensalon.com/contact</loc>");
    expect(xml).not.toContain("<lastmod>");
  });

  it("does not let a public child override an excluded private subtree", () => {
    const root = createRootRoute({ staticData: { sitemap: false } });
    const privateParent = createRoute({
      getParentRoute: () => root,
      path: "private",
      staticData: { sitemap: "exclude-subtree" },
    });
    const child = createRoute({
      getParentRoute: () => privateParent,
      path: "child",
      staticData: { sitemap: true },
    });
    const publicPage = createRoute({
      getParentRoute: () => root,
      path: "public",
      staticData: { sitemap: true },
    });
    const excluded = createRoute({
      getParentRoute: () => root,
      path: "hidden",
      staticData: { sitemap: false },
    });
    const testRouter = createRouter({
      routeTree: root.addChildren([privateParent.addChildren([child]), publicPage, excluded]),
    });
    expect(isSitemapRouteIncluded(child)).toBe(false);
    expect(sitemapStaticPaths(testRouter)).toEqual(["/public"]);
  });

  it.each(["//other.example/", "/contact?email=test", "/contact#form", "/../private", "/%ZZ"])(
    "rejects unsafe sitemap path %s",
    (path) => {
      expect(() => sitemapXML("https://www.vaskensalon.com", [{ path }])).toThrow(
        "Invalid sitemap path",
      );
    },
  );

  it("escapes XML and preserves only explicitly supplied page timestamps", () => {
    const xml = sitemapXML("https://www.vaskensalon.com", [{ path: "/a&b", lastmod: "2026-11-11" }]);
    expect(xml).toContain("/a&amp;b</loc>");
    expect(xml).toContain("<lastmod>2026-11-11</lastmod>");
  });
});
