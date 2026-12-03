import { PAINT_COLORS } from "../../sites/vatos-painting/lib/palette.js";
import { repaintWithGemini, repaintWithOpenAI } from "../lib/vatos-ai.mjs";

const maxPhotoSize = 2_000_000;
const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
const fail = (error, status) => Response.json({ error }, { status, headers });

export default async function handler(request) {
  if (request.method !== "POST") return fail("Use POST.", 405);
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return fail("Invalid origin.", 403);
  if (Number(request.headers.get("Content-Length")) > maxPhotoSize + 2048) {
    return fail("Photo is too large.", 413);
  }
  const form = await request.formData().catch(() => null);
  const photo = form?.get("photo");
  const color = PAINT_COLORS.find(({ hex }) => hex === form?.get("hex"));
  const surface = form?.get("surface");
  if (!(photo instanceof File) || photo.type !== "image/jpeg" || photo.size > maxPhotoSize ||
      photo.size < 3 || !color || !["interior", "exterior"].includes(surface)) {
    return fail("Choose a supported photo, color and surface.", 400);
  }
  const signature = new Uint8Array(await photo.slice(0, 3).arrayBuffer());
  if (signature[0] !== 255 || signature[1] !== 216 || signature[2] !== 255) {
    return fail("Choose a valid JPEG photo.", 400);
  }

  const prompt = `Change the paint on the ${surface} wall surfaces in this photograph to ${color.name} (${color.hex}).
    Preserve the original scene, framing, architecture, openings, furniture, plants, shadows and lighting.
    Render a realistic coat of paint. Do not add text or a watermark.`;
  try {
    const start = Date.now();
    const image = await repaintWithGemini(photo, prompt).catch((error) => {
      // An unsupported request can be retried on the second provider within this function's time budget.
      if (![400, 404, 405, 415, 422, 501].includes(error.upstreamStatus) || Date.now() - start > 7_000) {
        throw error;
      }
      return repaintWithOpenAI(photo, prompt);
    });
    return new Response(image.bytes, {
      headers: { ...headers, "Content-Type": image.type },
    });
  } catch (error) {
    console.error("Vatos repaint failed", error.name,
      error.message.startsWith("AI gateway") ? error.message : "");
    return fail("The image could not be rendered. Please try again.", 503);
  }
}

export const config = {
  rateLimit: { windowLimit: 3, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
