export async function callOpenAI(path, { body, timeout }) {
  const key = process.env.OPENAI_API_KEY;
  const base = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  if (!key) throw new Error("AI gateway configuration is unavailable");

  const response = await fetch(base.replace(/\/$/, "") + path, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      ...(body instanceof FormData ? {} : { "Content-Type": "application/json" }),
    },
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
