import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { helperInstructions, helperRequestSchema } from "./service-helper";

const json = (status: number, error: string) =>
  new Response(JSON.stringify({ error }), { status, headers: { "Content-Type": "application/json" } });

function describe(error: unknown): { status: number; message: string } {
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
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, "Please ask your question again.");
  }
  const parsed = helperRequestSchema.safeParse(body);
  if (!parsed.success) return json(400, parsed.error.issues[0]?.message ?? "Please ask your question again.");
  const { page, messages } = parsed.data;

  let stream: Awaited<ReturnType<typeof open>>;
  try {
    stream = await open(page, messages);
  } catch (error) {
    const { status, message } = describe(error);
    return json(status, message);
  }

  const encoder = new TextEncoder();
  const text = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "response.output_text.delta") controller.enqueue(encoder.encode(event.delta));
        }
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

function open(page: string, messages: { role: "user" | "assistant"; content: string }[]) {
  return streamResponse({
    model: "openai/gpt-6-astra",
    instructions: helperInstructions(page),
    input: messages.map((message) => ({ role: message.role, content: message.content })),
    reasoning: { effort: "low" },
  });
}
