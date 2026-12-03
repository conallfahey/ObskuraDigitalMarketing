export async function callOpenAI(path, { body, timeout }) {
  const key = process.env.OPENAI_API_KEY;
  const base = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  if (!key) throw new Error("AI gateway configuration is unavailable");

  const response = await fetch(base.replace(/\/$/, "") + path, {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body,
    signal: AbortSignal.timeout(timeout),
  });

  if (!response.ok) {
    const reason = await response.json().catch(() => ({}));
    const code = reason?.error?.code;
    const safeCode = typeof code === "string" && /^[\w-]{1,80}$/.test(code) ? " " + code : "";
    throw new Error("AI gateway returned " + response.status + safeCode);
  }
  return response.json();
}

export async function repaintWithGemini(photo, prompt) {
  const key = process.env.GEMINI_API_KEY;
  const base = process.env.GOOGLE_GEMINI_BASE_URL || "https://generativelanguage.googleapis.com";
  if (!key) throw new Error("AI gateway configuration is unavailable");

  const input = Buffer.from(await photo.arrayBuffer()).toString("base64");
  const response = await fetch(
    base.replace(/\/$/, "") + "/v1beta/models/gemini-2.5-flash-image:generateContent",
    {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }, { inlineData: { mimeType: photo.type, data: input } }] }],
        generationConfig: { responseModalities: ["TEXT", "IMAGE"] },
      }),
      signal: AbortSignal.timeout(53_000),
    },
  );
  if (!response.ok) {
    const error = new Error("AI gateway returned " + response.status);
    error.upstreamStatus = response.status;
    throw error;
  }
  const result = await response.json();
  const parts = result.candidates?.[0]?.content?.parts ?? [];
  const image = parts.map((part) => part.inlineData).find((data) =>
    data?.data && ["image/jpeg", "image/png", "image/webp"].includes(data.mimeType));
  if (!image) throw new Error("AI gateway returned no image");
  return { bytes: Buffer.from(image.data, "base64"), type: image.mimeType };
}

export async function repaintWithOpenAI(photo, prompt) {
  const input = Buffer.from(await photo.arrayBuffer()).toString("base64");
  const result = await callOpenAI("/responses", {
    timeout: 47_000,
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      store: false,
      input: [{ role: "user", content: [
        { type: "input_text", text: prompt },
        { type: "input_image", image_url: "data:" + photo.type + ";base64," + input, detail: "auto" },
      ] }],
      tools: [{ type: "image_generation", quality: "low", output_format: "jpeg" }],
      tool_choice: { type: "image_generation" },
    }),
  });
  const image = result.output?.find((item) => item.type === "image_generation_call")?.result;
  if (!image) throw new Error("AI gateway returned no image");
  return { bytes: Buffer.from(image, "base64"), type: "image/jpeg" };
}
