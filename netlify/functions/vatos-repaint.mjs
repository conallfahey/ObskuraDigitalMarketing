import { PAINT_COLORS } from "../../sites/vatos-painting/lib/palette.js";
import { callOpenAI } from "../lib/vatos-ai.mjs";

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

  const body = new FormData();
  body.set("model", "gpt-image-1.5");
  body.set("image", photo, "photo.jpg");
  body.set("size", "1024x1024");
  body.set("quality", "low");
  body.set("output_format", "jpeg");
  body.set("prompt", `Change the paint on the ${surface} wall surfaces in this photograph to ${color.name} (${color.hex}).
    Preserve the original scene, framing, architecture, openings, furniture, plants, shadows and lighting.
    Render a realistic coat of paint. Do not add text or a watermark.`);
  try {
    const result = await callOpenAI("/images/edits", { body, timeout: 53_000 });
    const image = result.data?.[0]?.b64_json;
    if (!image) throw new Error("AI gateway returned no image");
    return new Response(Buffer.from(image, "base64"), {
      headers: { ...headers, "Content-Type": "image/jpeg" },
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
