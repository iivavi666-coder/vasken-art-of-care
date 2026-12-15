import { describe, expect, it, vi } from "vitest";
import { handleRankyakWebhook, type ArticleRow } from "./rankyak.server";

const SECRET = "test-secret";
const article = {
  id: 42,
  slug: "balayage-care",
  title: "Balayage care",
  excerpt: "Keep it bright.",
  meta_title: "Balayage care | Vasken",
  meta_description: "How to care for balayage.",
  html: "<p>Body</p>",
  markdown: "Body",
  header_image_url: null,
  publish_at: "2026-01-01T06:00:00+00:00",
  published_at: "2026-01-01T06:00:00+00:00",
  updated_at: null,
  archived_at: null,
};

function send(body: unknown, init: { secret?: string; method?: string } = {}) {
  const upsert = vi.fn<(row: ArticleRow) => Promise<void>>(async () => {});
  const method = init.method ?? "POST";
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (init.secret !== undefined) headers["x-rankyak-secret"] = init.secret;
  const request = new Request("https://preview.invalid/api/public/rankyak-webhook", {
    method,
    headers,
    ...(method === "POST" ? { body: JSON.stringify(body) } : {}),
  });
  return handleRankyakWebhook(request, { secret: SECRET, upsert }).then((response) => ({
    response,
    upsert,
  }));
}

describe("RankYak webhook", () => {
  it("answers any method other than POST with 405", async () => {
    const { response, upsert } = await send(null, { method: "GET", secret: SECRET });
    expect(response.status).toBe(405);
    expect(upsert).not.toHaveBeenCalled();
  });

  it.each([undefined, "wrong"])(
    "rejects a missing or different secret (%s) with 401",
    async (secret) => {
      const { response, upsert } = await send(
        { event: "article.published", status: "published", article },
        secret === undefined ? {} : { secret },
      );
      expect(response.status).toBe(401);
      expect(await response.json()).toEqual({ error: "Invalid secret" });
      expect(upsert).not.toHaveBeenCalled();
    },
  );

  it("answers a ping with ok and saves nothing", async () => {
    const { response, upsert } = await send({ event: "ping" }, { secret: SECRET });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(upsert).not.toHaveBeenCalled();
  });

  it("saves the article with the top-level status and returns its public address", async () => {
    const { response, upsert } = await send(
      { event: "article.updated", status: "draft", article },
      { secret: SECRET },
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      url: "https://www.vaskensalon.com/blog/balayage-care",
    });
    expect(upsert).toHaveBeenCalledTimes(1);
    expect(upsert).toHaveBeenCalledWith({ ...article, status: "draft" });
  });

  it("answers a failed save with 500 and the reason", async () => {
    const upsert = vi.fn(async () => {
      throw new Error("database unavailable");
    });
    const request = new Request("https://preview.invalid/api/public/rankyak-webhook", {
      method: "POST",
      headers: { "x-rankyak-secret": SECRET },
      body: JSON.stringify({ event: "article.published", status: "published", article }),
    });
    const response = await handleRankyakWebhook(request, { secret: SECRET, upsert });
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "database unavailable" });
  });

  it("answers an unusable article with 500 and saves nothing", async () => {
    const { response, upsert } = await send(
      { event: "article.published", status: "published", article: { ...article, slug: "" } },
      { secret: SECRET },
    );
    expect(response.status).toBe(500);
    expect(upsert).not.toHaveBeenCalled();
  });
});
