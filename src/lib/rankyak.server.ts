import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { SITE_URL } from "./salon";

/** A date RankYak sends as ISO text, or nothing. */
const optionalDate = z
  .string()
  .refine((value) => !Number.isNaN(Date.parse(value)), "Invalid date")
  .nullish()
  .transform((value) => value ?? null);
const optionalText = z
  .string()
  .nullish()
  .transform((value) => value ?? null);

const articleSchema = z.object({
  id: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(300)
    .regex(/^[^/?#\\\s]+$/, "Invalid slug"),
  title: z.string().trim().min(1),
  excerpt: optionalText,
  meta_title: optionalText,
  meta_description: optionalText,
  html: optionalText,
  markdown: optionalText,
  header_image_url: optionalText,
  publish_at: optionalDate,
  published_at: optionalDate,
  updated_at: optionalDate,
  archived_at: optionalDate,
});

const payloadSchema = z.object({
  event: z.string(),
  status: z.enum(["published", "draft"]),
  article: articleSchema,
});

export type ArticleRow = z.infer<typeof articleSchema> & { status: "published" | "draft" };

export interface RankyakDeps {
  /** The shared secret saved for this site; undefined when it has not been saved. */
  secret: string | undefined;
  /** Replaces the article with the same id, or adds it. Throws on failure. */
  upsert: (row: ArticleRow) => Promise<void>;
}

function secretMatches(received: string | null, expected: string): boolean {
  if (!received) return false;
  const a = createHash("sha256").update(received).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

/** Public address of an article on the published site; never derived from the request. */
export function articleUrl(slug: string): string {
  return `${SITE_URL}/blog/${encodeURIComponent(slug)}`;
}

export async function handleRankyakWebhook(request: Request, deps: RankyakDeps): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers: { Allow: "POST" } },
    );
  }
  try {
    if (!deps.secret) throw new Error("The webhook secret is not configured");
    if (!secretMatches(request.headers.get("x-rankyak-secret"), deps.secret)) {
      return Response.json({ error: "Invalid secret" }, { status: 401 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new Error("The request body is not valid JSON");
    }

    // RankYak's connection test: answer without saving anything.
    if (
      typeof body === "object" &&
      body !== null &&
      (body as { event?: unknown }).event === "ping"
    ) {
      return Response.json({ ok: true });
    }

    const parsed = payloadSchema.safeParse(body);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      throw new Error(
        `Invalid article payload${issue ? `: ${issue.path.join(".")} ${issue.message}` : ""}`,
      );
    }
    const { article, status } = parsed.data;
    await deps.upsert({ ...article, status });
    return Response.json({ url: articleUrl(article.slug) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    console.error("[rankyak-webhook]", message);
    return Response.json({ error: message }, { status: 500 });
  }
}
