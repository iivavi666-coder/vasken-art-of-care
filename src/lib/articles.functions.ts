import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchArticle, fetchArticleList } from "./articles.server";

export const listArticles = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ page: z.number().int().min(1).max(10000) }).parse(d))
  .handler(async ({ data }) => fetchArticleList(data.page));

export const getArticle = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().min(1).max(300) }).parse(d))
  .handler(async ({ data }) => fetchArticle(data.slug));
