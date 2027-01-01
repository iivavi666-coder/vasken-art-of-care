import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { articleText } from "./article-sections";
import { fetchArticle } from "./articles.server";
import {
  helperInstructions,
  helperRequestSchema,
  journalInstructions,
  journalRequestSchema,
  type HelperMessages,
} from "./service-helper";

export const json = (status: number, error: string) =>
  new Response(JSON.stringify({ error }), { status, headers: { "Content-Type": "application/json" } });

export function describe(error: unknown): { status: number; message: string } {
  if (error instanceof GatewayError) {
    console.error("service helper gateway error", JSON.stringify(error.toJSON()));
    if (error.code === "rate_limited") return { status: 429, message: "The helper is busy right now. Please try again in a moment." };
    if (error.code === "payment_required") return { status: 503, message: "The helper is unavailable right now. Please send your question to the salon instead." };
  } else {
    console.error("service helper error", error);
  }
  return { status: 502, message: "The helper could not answer just now. Please send your question to the salon instead." };
}

/** Answers one visitor question as a plain-text stream, from the salon's published information only. */
export async function handleServiceHelper(request: Request): Promise<Response> {
  const parsed = helperRequestSchema.safeParse(await readBody(request));
  if (!parsed.success) return json(400, parsed.error.issues[0]?.message ?? "Please ask your question again.");
  return answer(helperInstructions(parsed.data.page), parsed.data.messages);
}

/** Answers one reader question from a published Journal article and the salon's own information. */
export async function handleJournalHelper(request: Request): Promise<Response> {
  const parsed = journalRequestSchema.safeParse(await readBody(request));
  if (!parsed.success) return json(400, parsed.error.issues[0]?.message ?? "Please ask your question again.");
  let article: Awaited<ReturnType<typeof fetchArticle>>;
  try {
    article = await fetchArticle(parsed.data.slug);
  } catch (error) {
    const { status, message } = describe(error);
    return json(status, message);
  }
  if (!article) return json(404, "This article is no longer published.");
  return answer(
    journalInstructions({ title: article.title, text: articleText(article.html ?? "") }),
    parsed.data.messages,
  );
}

/** The request's JSON, or null when there is none, which every schema here rejects. */
export async function readBody(request: Request): Promise<unknown> {
  return request.json().catch(() => null);
}

async function answer(instructions: string, messages: HelperMessages): Promise<Response> {
  let stream: Awaited<ReturnType<typeof open>>;
  try {
    stream = await open(instructions, messages);
  } catch (error) {
    const { status, message } = describe(error);
    return json(status, message);
  }

  const encoder = new TextEncoder();
  const text = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        let completed = false;
        for await (const event of stream) {
          if (event.type === "response.completed") completed = true;
          if (event.type === "response.output_text.delta") controller.enqueue(encoder.encode(event.delta));
        }
        // A broken-off answer must reach the visitor as a failure, never as a finished answer.
        if (!completed) throw new Error("The answer stopped before it was complete.");
        controller.close();
      } catch (error) {
        describe(error);
        controller.error(error);
      }
    },
  });
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function open(instructions: string, messages: HelperMessages) {
  return streamResponse({
    model: "openai/gpt-6-astra",
    instructions,
    input: messages.map((message) => ({ role: "user", content: message.content })),
    reasoning: { effort: "low" },
  });
}
