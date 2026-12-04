import "server-only";
import { env } from "./env";

export const MEDIA_FOLDER = "/sns";

function authHeader() {
  if (!env.imagekitPrivateKey) throw new Error("ImageKit is not configured");
  return `Basic ${Buffer.from(`${env.imagekitPrivateKey}:`).toString("base64")}`;
}

async function call(url, init = {}) {
  const res = await fetch(url, {
    ...init,
    cache: "no-store",
    headers: { Authorization: authHeader(), ...init.headers },
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`ImageKit request failed (${res.status})`);
  return res.status === 204 ? null : res.json();
}

export async function listImages() {
  const q = new URLSearchParams({
    path: MEDIA_FOLDER,
    fileType: "image",
    sort: "DESC_CREATED",
    limit: "500",
  });
  const files = await call(`https://api.imagekit.io/v1/files?${q}`);
  return files.map((f) => ({
    id: f.fileId,
    name: f.name,
    url: `${env.imagekitUrl}${f.filePath}`,
    size: f.size,
    width: f.width,
    height: f.height,
  }));
}

export async function uploadImage(buffer, fileName, mime) {
  const form = new FormData();
  form.append("file", new Blob([buffer], { type: mime }), fileName);
  form.append("fileName", fileName);
  form.append("folder", MEDIA_FOLDER);
  form.append("useUniqueFileName", "true");
  const f = await call("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    body: form,
  });
  return { id: f.fileId, name: f.name, url: `${env.imagekitUrl}${f.filePath}`, width: f.width, height: f.height };
}
