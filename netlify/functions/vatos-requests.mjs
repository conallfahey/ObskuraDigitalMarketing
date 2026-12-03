import { getStore } from "@netlify/blobs";
import { z } from "zod";
import { callOpenAI } from "../lib/vatos-ai.mjs";
import { BUSINESS } from "../../sites/vatos-painting/lib/site.js";

const text = (max) => z.string().trim().max(max).default("");
const phoneDigits = (value) => value.replace(/\D/g, "");
const leadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().max(40).refine((value) => phoneDigits(value).length >= 7),
  email: text(160).refine((value) => !value || z.email().safeParse(value).success),
  service: text(120),
  timing: text(160),
  address: text(200),
  message: text(2000),
  source: z.enum(["chat", "estimator", "contact"]),
  estimate_summary: text(400),
});

const leadRequest = z.object({
  action: z.literal("lead"),
  requestId: z.uuid(),
  data: leadSchema.extend({ source: z.enum(["estimator", "contact"]) }),
});
const chatRequest = z.object({
  action: z.literal("chat"),
  requestId: z.uuid(),
  data: z.object({
    messages: z.array(z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().trim().min(1).max(1500),
    })).min(1).max(20).refine((messages) => messages.at(-1).role === "user"),
  }),
});
const requestSchema = z.discriminatedUnion("action", [leadRequest, chatRequest]);

const answerSchema = z.object({
  reply: z.string().min(1).max(1500),
  ready_to_book: z.boolean(),
  name: text(120),
  phone: text(40),
  service: text(120),
  address: text(200),
});

const instructions = `You are the booking concierge for ${BUSINESS.name}, owned by Cesar Perez in Bakersfield, California.
Services include interior painting, exterior painting, cabinet refinishing, drywall repair, and light carpentry.
The phone number is ${BUSINESS.phone}. Hours are Monday to Friday, 9am to 6pm.
Interior repaints often start around $1,600 for two rooms, exterior repaints around $3,200 and cabinet refinishing around $2,400.
The estimate page gives a range. Cesar confirms a final price during a free walkthrough.
Use at most two short sentences. Ask one question at a time: what they want painted, their address or neighbourhood, their name, and their phone number.
Only set ready_to_book when a visitor requests a walkthrough and has supplied those four details. Copy the name, address and phone from the visitor's own messages.
Use empty strings for missing data. Never promise an appointment, a fixed price, a discount, or that a request has been saved.`;

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}

function saveLead(id, lead) {
  return getStore("vatos-painting-leads").setJSON(id, {
    ...lead,
    status: "new",
    created_at: new Date().toISOString(),
  }, { onlyIfNew: true });
}

async function concierge(id, messages) {
  const result = await callOpenAI("/chat/completions", {
    timeout: 20_000,
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      messages: [{ role: "system", content: instructions }, ...messages],
      max_completion_tokens: 500,
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "vatos_concierge",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              reply: { type: "string" },
              ready_to_book: { type: "boolean" },
              name: { type: "string" },
              phone: { type: "string" },
              service: { type: "string" },
              address: { type: "string" },
            },
            required: ["reply", "ready_to_book", "name", "phone", "service", "address"],
          },
        },
      },
    }),
  });
  const answer = answerSchema.parse(JSON.parse(result.choices[0].message.content));
  if (!answer.ready_to_book) return { reply: answer.reply, booked: false };

  const visitorMessages = messages.filter(({ role }) => role === "user");
  const suppliedPhone = visitorMessages.some(({ content }) =>
    phoneDigits(content).includes(phoneDigits(answer.phone)));
  if (!answer.name || !answer.service || !answer.address || !suppliedPhone || phoneDigits(answer.phone).length < 7) {
    return { reply: "Could you confirm the painting service, neighborhood, your name and your callback number?", booked: false };
  }

  const lead = leadSchema.parse({
    name: answer.name,
    phone: answer.phone,
    service: answer.service,
    address: answer.address,
    source: "chat",
  });
  await saveLead(id, lead);
  return { reply: "Your walkthrough request is saved. Vatos Painting will call to arrange a time.", booked: true };
}

export default async function handler(request) {
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return json({ error: "Invalid origin." }, 403);
  if (!(request.headers.get("Content-Type") ?? "").startsWith("application/json")) {
    return json({ error: "Use JSON." }, 415);
  }
  const body = await request.text();
  if (body.length > 40_000) return json({ error: "Request is too large." }, 413);
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return json({ error: "Invalid JSON." }, 400);
  }
  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) return json({ error: "Check the information you entered." }, 400);

  const { action, requestId, data } = parsed.data;
  try {
    if (action === "chat") return json(await concierge(requestId, data.messages));
    await saveLead(requestId, data);
    return json({ id: requestId });
  } catch (error) {
    console.error("Vatos request failed", action, error.name,
      error.message.startsWith("AI gateway") ? error.message : "");
    return json({ error: "Please try again or call Vatos Painting." }, 503);
  }
}

export const config = {
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
