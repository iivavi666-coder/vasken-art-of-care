import { queryOptions } from "@tanstack/react-query";
import { getArticle, listArticles } from "./articles.functions";

export const articleListQuery = (page: number) =>
  queryOptions({
    queryKey: ["articles", "list", page],
    queryFn: () => listArticles({ data: { page } }),
    staleTime: 60_000,
  });

export const articleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["articles", "detail", slug],
    queryFn: () => getArticle({ data: { slug } }),
    staleTime: 60_000,
  });

/** Publication date as readers see it, in the salon's time zone. */
export function articleDate(value: string | null): string | null {
  if (!value) return null;
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "America/New_York",
  }).format(new Date(value));
}
