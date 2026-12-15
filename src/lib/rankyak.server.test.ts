import { describe, expect, it, vi } from "vitest";
import { articleNotice, handleRankyakWebhook, type ArticleRow } from "./rankyak.server";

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

describe("RankYak owner email", () => {
  const row: ArticleRow = { ...article, status: "published" };
  const at = new Date("2026-12-15T01:40:30Z");

  it("names a published article and links to it for review", () => {
    const notice = articleNotice("article.published", row, at);
    expect(notice.subject).toBe("RankYak published an article: Balayage care");
    expect(notice.text).toContain("Review it: https://www.vaskensalon.com/blog/balayage-care");
  });

  it("names an update, and gives each update its own key", () => {
    const first = articleNotice(
      "article.updated",
      { ...row, updated_at: "2026-01-02T00:00:00Z" },
      at,
    );
    const second = articleNotice(
      "article.updated",
      { ...row, updated_at: "2026-01-03T00:00:00Z" },
      at,
    );
    expect(first.subject).toBe("RankYak updated an article: Balayage care");
    expect(first.key).not.toBe(second.key);
  });

  it("says a draft is hidden and gives no link", () => {
    const notice = articleNotice("article.updated", { ...row, status: "draft" }, at);
    expect(notice.text).toContain("Draft (hidden from visitors)");
    expect(notice.text).not.toContain("Review it:");
  });

  it("emails once per saved article, never for a ping or a refused request", async () => {
    const notify = vi.fn(async () => {});
    const upsert = vi.fn(async () => {});
    const post = (body: unknown, secret: string) =>
      handleRankyakWebhook(
        new Request("https://preview.invalid/api/public/rankyak-webhook", {
          method: "POST",
          headers: { "x-rankyak-secret": secret },
          body: JSON.stringify(body),
        }),
        { secret: SECRET, upsert, notify },
      );
    const payload = { event: "article.published", status: "published", article };
    await post({ event: "ping" }, SECRET);
    await post(payload, "wrong");
    expect(notify).not.toHaveBeenCalled();
    await post(payload, SECRET);
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("still accepts the article when the email fails", async () => {
    const response = await handleRankyakWebhook(
      new Request("https://preview.invalid/api/public/rankyak-webhook", {
        method: "POST",
        headers: { "x-rankyak-secret": SECRET },
        body: JSON.stringify({ event: "article.published", status: "published", article }),
      }),
      {
        secret: SECRET,
        upsert: async () => {},
        notify: async () => {
          throw new Error("mail down");
        },
      },
    );
    expect(response.status).toBe(200);
  });
});
