// Images for the admin's picture picker. Admin only; the ImageKit private key never leaves the server.
import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/server/auth";
import { listImages, uploadImage } from "@/lib/server/imagekit";
import { slugify } from "@/lib/content/sanitize";

// Hosts such as Vercel reject request bodies above about 4.5 MB.
const MAX_BYTES = 4 * 1024 * 1024;

const reply = (message, status) => NextResponse.json({ error: message }, { status });

/** Blocks other websites from sending changes with the admin's cookies. */
function sameOrigin(request) {
  try {
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    return new URL(request.headers.get("origin")).host === host;
  } catch {
    return false;
  }
}

/** The real file type, read from its first bytes. The browser's claim is ignored. */
function detect(buffer) {
  const text = (a, b) => buffer.toString("latin1", a, b);
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return ["jpg", "image/jpeg"];
  if (text(0, 8) === "\x89PNG\r\n\x1a\n") return ["png", "image/png"];
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return ["webp", "image/webp"];
  if (text(4, 8) === "ftyp" && /^avi[fs]$/.test(text(8, 12))) return ["avif", "image/avif"];
  if (/^GIF8[79]a$/.test(text(0, 6))) return ["gif", "image/gif"];
  return null; // SVG and everything else is refused
}

export async function GET() {
  if (!(await getAdmin())) return reply("Please sign in again.", 401);
  try {
    return NextResponse.json({ files: await listImages() }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("media list failed:", e?.message);
    return reply("Could not load images.", 502);
  }
}

export async function POST(request) {
  if (!sameOrigin(request)) return reply("Request refused.", 403);
  if (!(await getAdmin())) return reply("Please sign in again.", 401);

  const length = Number(request.headers.get("content-length"));
  if (!length || length > MAX_BYTES + 64 * 1024) return reply("Image must be smaller than 4 MB.", 413);

  try {
    const file = (await request.formData()).get("file");
    if (!file || typeof file === "string") return reply("No image received.", 400);
    if (file.size > MAX_BYTES) return reply("Image must be smaller than 4 MB.", 413);

    const buffer = Buffer.from(await file.arrayBuffer());
    const type = detect(buffer);
    if (!type) return reply("Only JPG, PNG, WebP, AVIF and GIF images are allowed.", 415);

    const base = slugify(String(file.name || "").replace(/\.[^.]*$/, "")) || "image";
    const saved = await uploadImage(buffer, `${base}.${type[0]}`, type[1]);
    return NextResponse.json({ file: saved });
  } catch (e) {
    console.error("media upload failed:", e?.message);
    return reply("Upload failed. Please try again.", 502);
  }
}

