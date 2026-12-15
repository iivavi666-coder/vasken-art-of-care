import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export const ARTICLES_PER_PAGE = 12;

/** Reads as a signed-out visitor, so only published articles are ever returned. */
function publicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("The article database is not configured");
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
          headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function fetchArticleList(page: number) {
  const from = (page - 1) * ARTICLES_PER_PAGE;
  const { data, error, count } = await publicClient()
    .from("articles")
    .select("id, slug, title, excerpt, header_image_url, published_at", { count: "exact" })
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("id", { ascending: false })
    .range(from, from + ARTICLES_PER_PAGE - 1);
  if (error) throw new Error("Articles could not be loaded");
  const total = count ?? 0;
  return {
    articles: data,
    page,
    pageCount: Math.max(1, Math.ceil(total / ARTICLES_PER_PAGE)),
  };
}

export async function fetchArticle(slug: string) {
  const { data, error } = await publicClient()
    .from("articles")
    .select(
      "id, slug, title, excerpt, meta_title, meta_description, html, header_image_url, published_at, updated_at",
    )
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error("The article could not be loaded");
  return data;
}

/** Slugs and dates of every published article, read a batch at a time for the sitemap. */
export async function fetchArticleSitemapEntries(limit = 5000) {
  const client = publicClient();
  const entries: { slug: string; lastmod: string | undefined }[] = [];
  const batch = 1000;
  while (entries.length < limit) {
    const { data, error } = await client
      .from("articles")
      .select("slug, published_at, updated_at")
      .eq("status", "published")
      .order("id", { ascending: true })
      .range(entries.length, entries.length + batch - 1);
    if (error) throw new Error("Articles could not be loaded");
    for (const row of data) {
      const date = row.updated_at ?? row.published_at;
      entries.push({ slug: row.slug, lastmod: date ? date.slice(0, 10) : undefined });
    }
    if (data.length === 0) break;
  }
  return entries;
}
