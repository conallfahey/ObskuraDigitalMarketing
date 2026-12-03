async function post(endpoint, body) {
  const response = await fetch("/.netlify/functions/" + endpoint, {
    method: "POST",
    ...(body instanceof FormData ? { body } : {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  });
  if (!response.ok) throw new Error("Request failed");
  return response;
}

export async function submitLead({ data, requestId }) {
  const response = await post("vatos-requests", { action: "lead", data, requestId });
  return response.json();
}

export async function askConcierge({ data, requestId }) {
  const response = await post("vatos-requests", { action: "chat", data, requestId });
  return response.json();
}

export async function renderRepaintPreview(photo, color, surface) {
  const image = await createImageBitmap(photo);
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const context = canvas.getContext("2d", { alpha: false });
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();

  const compactPhoto = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.87));
  if (!compactPhoto) throw new Error("Could not read that photo");

  const body = new FormData();
  body.set("photo", compactPhoto, "photo.jpg");
  body.set("hex", color.hex);
  body.set("surface", surface);
  const response = await post("vatos-repaint", body);
  return response.blob();
}
