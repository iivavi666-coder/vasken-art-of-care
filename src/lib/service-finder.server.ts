import { streamResponse } from "@lovable.dev/ai-gateway";
import { FINDER_PICKS_MAX, finderInput, finderInstructions, finderRequestSchema, readPicks, type FinderRequest } from "./service-finder";
import { describe, json, readBody } from "./service-helper.server";
import { ALL_SERVICES } from "./service-pages";

/** Suggests up to three services from the salon's menu for the visitor's answers. */
export async function handleServiceFinder(request: Request): Promise<Response> {
  const parsed = finderRequestSchema.safeParse(await readBody(request));
  if (!parsed.success) return json(400, parsed.error.issues[0]?.message ?? "Please choose again.");
  try {
    return Response.json({ picks: readPicks(await suggest(parsed.data)) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const { status, message } = describe(error);
    return json(status, message);
  }
}

async function suggest(answers: FinderRequest): Promise<string> {
  const stream = await streamResponse({
    model: "openai/gpt-6-astra",
    instructions: finderInstructions(),
    input: [{ role: "user", content: finderInput(answers) }],
    reasoning: { effort: "low" },
    text: {
      format: {
        type: "json_schema",
        name: "service_suggestions",
        strict: true,
        schema: {
          type: "object",
          additionalProperties: false,
          required: ["picks"],
          properties: {
            picks: {
              type: "array",
              maxItems: FINDER_PICKS_MAX,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["service", "reason"],
                properties: {
                  service: { type: "string", enum: ALL_SERVICES.map((service) => service.name) },
                  reason: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
  });
  let text = "";
  let completed = false;
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") text += event.delta;
    if (event.type === "response.completed") completed = true;
  }
  if (!completed) throw new Error("The suggestion stopped before it was complete.");
  return text;
}
